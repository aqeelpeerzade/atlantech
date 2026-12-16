<?php
/**
 * "Send your resume" popup (careers page) on the static site: e-mails the details with the CV
 * attached through ZeptoMail SMTP. Works on plain cPanel hosting, no Node.js needed.
 *
 * SMTP settings are NOT in this file. They are read from "atlantech-mail.env" in the hosting home
 * folder (/home/<user>/atlantech-mail.env, one level above public_html, so nobody can open it
 * from a browser). Format, one per line:
 *   SMTP_HOST=smtp.zeptomail.in
 *   SMTP_PORT=465
 *   SMTP_USER=emailapikey
 *   SMTP_PASS=...
 *   SMTP_FROM=hr-notifications@atlantechglobal.com
 *   CAREERS_MAIL_TO=hr@atlantechglobal.com
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

const MAX_BYTES = 5242880; // 5 MB
const MIN_FILL_TIME_MS = 1000;
const RATE_MAX = 3; // submissions per IP ...
const RATE_WINDOW = 600; // ... per 10 minutes
const ALLOWED_ORIGINS = ['https://atlantechglobal.com', 'https://www.atlantechglobal.com'];
const TYPES = [
    'pdf' => 'application/pdf',
    'doc' => 'application/msword',
    'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function reply(bool $ok, string $message = '', int $status = 200): void
{
    http_response_code($status);
    echo json_encode($ok ? ['success' => true] : ['success' => false, 'message' => $message]);
    exit;
}

/** Reads KEY=value lines from the settings file outside public_html. */
function load_settings(): array
{
    $candidates = [dirname(__DIR__, 2) . '/atlantech-mail.env', dirname(__DIR__, 3) . '/atlantech-mail.env'];
    foreach ($candidates as $file) {
        if (!is_readable($file)) continue;
        $settings = [];
        foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
            $line = trim($line);
            if ($line === '' || $line[0] === '#' || strpos($line, '=') === false) continue;
            [$key, $value] = explode('=', $line, 2);
            $settings[trim($key)] = trim(trim($value), "\"'");
        }
        return $settings;
    }
    return [];
}

/** One line of plain text: no control characters, single spaces. */
function clean_line($value, int $max): string
{
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value);
    $value = trim(preg_replace('/\s+/u', ' ', $value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

function is_rate_limited(string $ip): bool
{
    $file = sys_get_temp_dir() . '/atl_resume_' . md5($ip);
    $now = time();
    $hits = is_readable($file) ? (json_decode((string) file_get_contents($file), true) ?: []) : [];
    $hits = array_values(array_filter($hits, fn($t) => $now - (int) $t < RATE_WINDOW));
    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
    return count($hits) > RATE_MAX;
}

/** PDF starts with "%PDF", DOCX is a ZIP ("PK"), old DOC is an OLE file. */
function looks_like_document(string $ext, string $head): bool
{
    if ($ext === 'pdf') return substr($head, 0, 4) === '%PDF';
    if ($ext === 'docx') return substr($head, 0, 2) === 'PK';
    return substr($head, 0, 4) === "\xD0\xCF\x11\xE0";
}

function encode_header(string $text): string
{
    return preg_match('/[^\x20-\x7E]/', $text) ? '=?UTF-8?B?' . base64_encode($text) . '?=' : $text;
}

/** Minimal SMTP client (SSL on 465, STARTTLS on 587) with AUTH LOGIN. Throws on any error. */
function smtp_send(array $cfg, string $to, string $message): void
{
    $host = $cfg['SMTP_HOST'];
    $port = (int) ($cfg['SMTP_PORT'] ?? 465) ?: 465;
    $remote = ($port === 465 ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $socket = @stream_socket_client($remote, $errno, $errstr, 20, STREAM_CLIENT_CONNECT, stream_context_create());
    if (!$socket) throw new RuntimeException("connect failed: $errstr ($errno)");
    stream_set_timeout($socket, 30);

    $read = function () use ($socket): string {
        $data = '';
        while (($line = fgets($socket, 1024)) !== false) {
            $data .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $data;
    };
    $command = function (?string $cmd, array $expect) use ($socket, $read): string {
        if ($cmd !== null) fwrite($socket, $cmd . "\r\n");
        $response = $read();
        if (!in_array((int) substr($response, 0, 3), $expect, true)) {
            throw new RuntimeException('SMTP error: ' . trim($response));
        }
        return $response;
    };

    $command(null, [220]);
    $command('EHLO atlantechglobal.com', [250]);
    if ($port !== 465) {
        $command('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new RuntimeException('TLS failed');
        $command('EHLO atlantechglobal.com', [250]);
    }
    $command('AUTH LOGIN', [334]);
    $command(base64_encode($cfg['SMTP_USER']), [334]);
    $command(base64_encode($cfg['SMTP_PASS']), [235]);
    $command('MAIL FROM:<' . $cfg['SMTP_FROM'] . '>', [250]);
    $command('RCPT TO:<' . $to . '>', [250, 251]);
    $command('DATA', [354]);
    // Dot-stuffing: a line starting with "." gets an extra "." (SMTP rule).
    $body = preg_replace('/^\./m', '..', $message);
    $command($body . "\r\n.", [250]);
    fwrite($socket, "QUIT\r\n");
    fclose($socket);
}

/** Sends through ZeptoMail's HTTPS API (api.zeptomail.in for smtp.zeptomail.in). Throws on any error. */
function zeptomail_api_send(array $cfg, string $to, string $subject, string $text, string $html, ?array $replyTo, array $attachment): void
{
    $apiHost = str_ireplace('smtp.', 'api.', $cfg['SMTP_HOST']);
    $payload = [
        'from' => ['address' => $cfg['SMTP_FROM'], 'name' => 'Atlantech Global Website'],
        'to' => [['email_address' => ['address' => $to]]],
        'subject' => $subject,
        'textbody' => $text,
        'htmlbody' => $html,
        'attachments' => [$attachment],
    ];
    if ($replyTo) $payload['reply_to'] = [['address' => $replyTo[0], 'name' => $replyTo[1]]];

    $ch = curl_init("https://$apiHost/v1.1/email");
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTPHEADER => [
            'Accept: application/json',
            'Content-Type: application/json',
            'Authorization: Zoho-enczapikey ' . $cfg['SMTP_PASS'],
        ],
        CURLOPT_POSTFIELDS => json_encode($payload),
    ]);
    $response = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);
    if ($response === false) throw new RuntimeException("API connect failed: $curlError");
    if ($status < 200 || $status >= 300) throw new RuntimeException("API error $status: " . substr((string) $response, 0, 500));
}

// ---------- request checks ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(false, 'Method not allowed.', 405);

$cfg = load_settings();
foreach (['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'] as $key) {
    if (empty($cfg[$key])) reply(false, 'The resume service is not configured.', 500);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, ALLOWED_ORIGINS, true)) reply(false, 'Forbidden.', 403);

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
if (is_rate_limited($ip)) reply(false, 'Too many submissions. Please try again later.', 429);

// Bots: hidden checkbox ticked or form filled impossibly fast. Pretend success, send nothing.
$elapsed = isset($_POST['elapsed_ms']) ? (float) $_POST['elapsed_ms'] : 0;
if (!empty($_POST['botcheck']) || $elapsed < MIN_FILL_TIME_MS) reply(true);

$name = clean_line($_POST['name'] ?? '', 100);
$role = clean_line($_POST['role'] ?? '', 120);
$email = clean_line($_POST['email'] ?? '', 254);
$phone = clean_line($_POST['phone'] ?? '', 32);
// Job application fields sent by ApplyForm (empty for the resume popup).
$job = clean_line($_POST['job'] ?? '', 120);
$coverLetter = clean_line($_POST['cover_letter'] ?? '', 2000);
$resumeLink = clean_line($_POST['resume_link'] ?? '', 500);
if (strlen($name) < 2 || strlen($role) < 2) reply(false, 'Please fill in your name and role.', 422);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) reply(false, 'Please enter a valid email address.', 422);
if ($resumeLink !== '' && !preg_match('#^https?://#i', $resumeLink)) reply(false, 'Your LinkedIn / portfolio link must start with https://', 422);

$cv = $_FILES['resume'] ?? null;
if (!$cv || ($cv['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE || empty($cv['size'])) reply(false, 'Please attach your resume.', 422);
if ($cv['error'] === UPLOAD_ERR_INI_SIZE || $cv['error'] === UPLOAD_ERR_FORM_SIZE || $cv['size'] > MAX_BYTES) {
    reply(false, 'Your resume must be 5 MB or smaller.', 422);
}
if ($cv['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($cv['tmp_name'])) reply(false, 'The upload failed. Please try again.', 400);

$ext = strtolower(pathinfo($cv['name'], PATHINFO_EXTENSION));
if (!array_key_exists($ext, TYPES)) reply(false, 'Your resume must be a PDF, DOC or DOCX file.', 422);
$content = (string) file_get_contents($cv['tmp_name']);
if (!looks_like_document($ext, $content)) reply(false, 'Your resume must be a PDF, DOC or DOCX file.', 422);

// ---------- build the e-mail ----------
$rows = [['Name', $name], ['Designation / role', $role]];
if ($email !== '') $rows[] = ['Email', $email];
if ($phone !== '') $rows[] = ['Phone', $phone];
// Job application fields, only when ApplyForm sent them.
if ($job !== '') $rows[] = ['Job', $job];
if ($resumeLink !== '') $rows[] = ['LinkedIn / portfolio', $resumeLink];
if ($coverLetter !== '') $rows[] = ['Cover letter', $coverLetter];
$rows[] = ['Submitted from', 'Careers page'];

$to = $cfg['CAREERS_MAIL_TO'] ?? ($cfg['MAIL_TO'] ?? 'hr-notifications@atlantechglobal.com');
$safeName = trim(preg_replace('/[^A-Za-z0-9._-]+/', '_', $name), '_') ?: 'resume';
$fileName = "Resume_{$safeName}.{$ext}";
$rows[] = ['CV attached', $fileName];

$text = implode("\r\n", array_map(fn($r) => $r[0] . ': ' . $r[1], $rows));
$text .= "\r\n\r\nThe candidate's CV is attached to this e-mail. If you cannot see the attachment, reply to this mail and we will resend it.";
$html = '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">';
foreach ($rows as [$label, $value]) {
    $html .= '<tr><td style="font-weight:bold;vertical-align:top">' . htmlspecialchars($label) . '</td><td>' . htmlspecialchars($value) . '</td></tr>';
}
$html .= '</table>';
$html .= '<p style="font-family:Arial,sans-serif;font-size:13px;color:#555">The candidate\'s CV is attached to this e-mail. If you cannot see the attachment, reply to this mail and we will resend it.</p>';

$mixed = 'mix_' . bin2hex(random_bytes(12));
$alt = 'alt_' . bin2hex(random_bytes(12));

$headers = [
    'Date: ' . date('r'),
    'From: ' . encode_header('Atlantech Global Website') . ' <' . $cfg['SMTP_FROM'] . '>',
    'To: <' . $to . '>',
    'Subject: ' . encode_header("Resume: $name ($role)"),
    'Message-ID: <' . bin2hex(random_bytes(16)) . '@atlantechglobal.com>',
    'MIME-Version: 1.0',
    "Content-Type: multipart/mixed; boundary=\"$mixed\"",
];
if ($email !== '') $headers[] = 'Reply-To: ' . encode_header($name) . " <$email>";

$message = implode("\r\n", $headers) . "\r\n\r\n"
    . "--$mixed\r\nContent-Type: multipart/alternative; boundary=\"$alt\"\r\n\r\n"
    . "--$alt\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($text)) . "\r\n"
    . "--$alt\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($html)) . "\r\n"
    . "--$alt--\r\n\r\n"
    . "--$mixed\r\nContent-Type: " . TYPES[$ext] . "; name=\"$fileName\"\r\n"
    . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$fileName\"\r\n\r\n"
    . chunk_split(base64_encode($content)) . "\r\n"
    . "--$mixed--";

try {
    // Shared hosting blocks outgoing SMTP ports (465/587: "Connection refused"), so for ZeptoMail we use its
    // HTTPS API (port 443, never blocked). ZeptoMail's SMTP password is the same "Send Mail token" the API uses.
    if (stripos($cfg['SMTP_HOST'], 'zeptomail') !== false && function_exists('curl_init')) {
        zeptomail_api_send($cfg, $to, "Resume: $name ($role)", $text, $html, $email !== '' ? [$email, $name] : null, [
            'name' => $fileName,
            'mime_type' => TYPES[$ext],
            'content' => base64_encode($content),
        ]);
    } else {
        smtp_send($cfg, $to, $message);
    }
    reply(true);
} catch (Throwable $error) {
    error_log('Resume delivery failed: ' . $error->getMessage());
    reply(false, 'We could not send your resume. Please try again later.', 502);
}
