import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { siteOpenGraph } from "@/lib/cms/server";
import ModernFaq, { type ModernFaqItem } from "./modernfaq";
import styles from "./page.module.css";

const OG_TITLE = "Application Modernization Services for US & UK Enterprises";
const OG_DESCRIPTION = "Modernize legacy applications with the right approach, from rehosting to a full rebuild, with Atlantech Global.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "Application Modernization Services | US & UK | Atlantech" },
    description:
        "Application modernization services for US & UK enterprises. Rehost, refactor or rebuild legacy apps with less risk, lower costs and cloud-ready architecture.",
    alternates: { canonical: "/digital-transformation-services/application-modernization/" },
    openGraph: { ...(await siteOpenGraph()), title: OG_TITLE, description: OG_DESCRIPTION },
    twitter: { card: "summary_large_image", title: OG_TITLE, description: OG_DESCRIPTION },
  };
}

/** Where the "Digital Transformation Services" breadcrumb links. Change if your parent page lives elsewhere. */
const PARENT_HREF = "/digital-transformation-services";
/** Hero image in /public/images — change the file name if yours differs. */
const HERO_IMAGE = "/images/digital-growth.png";

/* ---- path helpers: every icon is one stroke path on a 24×24 grid ---- */
const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const r = (x: number, y: number, w: number, h: number, k = 2) =>
    `M${x + k} ${y}h${w - 2 * k}a${k} ${k} 0 0 1 ${k} ${k}v${h - 2 * k}a${k} ${k} 0 0 1 ${-k} ${k}h${-(w - 2 * k)}a${k} ${k} 0 0 1 ${-k} ${-k}v${-(h - 2 * k)}a${k} ${k} 0 0 1 ${k} ${-k}z`;

const paths = {
    cloudUp: "M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1A4.5 4.5 0 0 1 17 18M12 20v-7M9 15l3-3 3 3",
    upload: "M12 18V6M7 11l5-5 5 5M5 21h14",
    codeBox: r(4, 4, 16, 16, 3) + "M10 10l-2 2 2 2M14 10l2 2-2 2",
    tree: r(4, 4, 6, 5, 1) + r(14, 10, 6, 5, 1) + r(14, 17, 6, 4, 1) + "M7 9v10h7M7 12.5h7",
    tools: "M14 7l3 3M4 20l9-9M15 3l6 6-3 3-6-6zM3 14l3-3 3 3-3 3z",
    chevron: "M9 6l6 6-6 6",
    arrow: "M5 12h14M13 6l6 6-6 6",
    checkCircle: c(12, 12, 9) + "M8.5 12.5l2.5 2.5 4.5-5",
    sync: c(12, 12, 9) + "M15.5 9.5a4.5 4.5 0 0 0-7.5 1M8.5 14.5a4.5 4.5 0 0 0 7.5-1M8 8v3h3M16 16v-3h-3",
    cube: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
    trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
    gauge: "M4 17a8 8 0 1 1 16 0M12 17l4-5M7 17h.01M17 17h.01",
    nodes: c(12, 12, 2.4) + c(12, 4, 1.6) + c(4.5, 16.5, 1.6) + c(19.5, 16.5, 1.6) + "M12 6v3.6M6 15.6l4-2.3M18 15.6l-4-2.3",
    scales: "M12 4v16M8 20h8M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z",
    wrench: c(12, 12, 9) + "M14.5 8.5a2.5 2.5 0 0 0-3 3L8.5 14.5l1 1 3-3a2.5 2.5 0 0 0 3-3l-1.5 1.5-1-1z",
    sliders: "M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6",
    cloudSync: "M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1A4.5 4.5 0 0 1 17 18zM9 14l3-3 3 3",
    help: c(12, 12, 9) + "M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01",
    badgeCheck: "M12 3l2.3 1.5 2.7-.2 1 2.5 2.2 1.6-.9 2.6.9 2.6-2.2 1.6-1 2.5-2.7-.2L12 21l-2.3-1.5-2.7.2-1-2.5-2.2-1.6.9-2.6-.9-2.6L6 8.8l1-2.5 2.7.2zM9 12l2 2 4-4",
    external: "M7 17L17 7M8 7h9v9",
} as const;

type IconName = keyof typeof paths;

function Ic({ name }: { name: IconName }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paths[name]} />
        </svg>
    );
}

const pad = (n: number) => String(n).padStart(2, "0");

const LEGACY_INTRO =
    "Legacy application modernization fixes the problems that build up when core systems outgrow their original design. Across US and UK enterprises, we see the same five issues again and again, and each one has a clear, practical fix that reduces cost and risk:";

const approaches: { icon: IconName; title: string; desc: string }[] = [
    { icon: "cloudUp", title: "Rehost", desc: "Move applications to cloud infrastructure with minimal code change." },
    { icon: "upload", title: "Replatform", desc: "Shift to a newer platform for targeted performance and cost gains." },
    { icon: "codeBox", title: "Refactor", desc: "Restructure and clean up code while keeping core features intact." },
    { icon: "tree", title: "Rearchitect", desc: "Redesign applications as microservices for greater scale and flexibility." },
    { icon: "tools", title: "Rebuild", desc: "Replace the old system through enterprise application development when it can no longer meet business needs." },
];

const challenges = [
    { problem: "High maintenance costs", fix: "Retire costly, outdated components.", solution: "Retire outdated components that are expensive to support." },
    { problem: "Limited scalability", fix: "Build architectures that flex with demand.", solution: "Scalable, cloud-ready architectures built for changing workloads." },
    { problem: "Disconnected applications", fix: "Connect systems through APIs and modern integrations.", solution: "API-led integration that connects every core system." },
    { problem: "Slow development cycles", fix: "Adopt DevOps, CI/CD and agile delivery.", solution: "Modern DevOps and CI/CD practices for faster releases." },
    { problem: "Technology constraints", fix: "Create a foundation for cloud, data and AI.", solution: "A flexible foundation ready for cloud, data and AI." },
];

const steps = [
    { title: "Assess", desc: "Map applications, dependencies, risks and costs." },
    { title: "Plan", desc: "Choose the right path per application." },
    { title: "Design", desc: "Define the target cloud-ready architecture." },
    { title: "Modernize", desc: "Transform in phases to limit disruption." },
    { title: "Test", desc: "Validate functionality, security, performance and compliance." },
    { title: "Optimize", desc: "Monitor, tune and keep improving after launch." },
];

const benefits: { icon: IconName; text: string }[] = [
    { icon: "trend", text: "Better application scalability" },
    { icon: "gauge", text: "Improved system performance" },
    { icon: "nodes", text: "Easier integration" },
    { icon: "scales", text: "Reduced technical debt" },
    { icon: "wrench", text: "Improved maintainability" },
    { icon: "sliders", text: "Greater technology flexibility" },
    { icon: "cloudSync", text: "Better readiness for cloud, AI and emerging technologies" },
];

const faqs: ModernFaqItem[] = [
    {
        q: "What are application modernization services?",
        a: "Application modernization services update legacy software so it runs on modern platforms, architectures and delivery practices. Depending on the system, that can mean moving it to the cloud, restructuring its code, breaking it into microservices or rebuilding it entirely. In the UK the term is often spelled application modernisation; the goal is the same.",
    },
    {
        q: "Does application modernization mean replacing legacy applications?",
        a: "No. Replacing an application is only one of five options. Many systems can be rehosted, replatformed or refactored, keeping the business logic your teams rely on while cutting cost and risk. A full rebuild through enterprise application development makes sense only when the existing application can no longer meet business needs.",
    },
    {
        q: "Why should enterprises modernize applications?",
        a: "Enterprises modernize applications to cut maintenance costs, reduce technical debt and remove the limits legacy systems put on growth. Modern applications scale more easily, integrate through APIs, are simpler to secure and support, and give US and UK businesses a ready foundation for cloud, data and AI initiatives.",
    },
];

/** Decorative "core mesh" diagram: five nodes around a core, on two dotted rings. */
function MeshDiagram() {
    const nodes = [
        { x: 120, y: 58, fill: "#5b6cf0" },
        { x: 179, y: 101, fill: "#6a7af0" },
        { x: 156, y: 170, fill: "#7a22c8" },
        { x: 84, y: 170, fill: "#630ed4" },
        { x: 61, y: 101, fill: "#7c3aed" },
    ];
    return (
        <svg className={styles.mesh} viewBox="0 0 240 240" role="img" aria-label="Core mesh connected to five services">
            <circle cx="120" cy="120" r="62" className={styles.meshRing} />
            <circle cx="120" cy="120" r="84" className={styles.meshRing} />
            {nodes.map((n) => (
                <line key={`l${n.x}`} x1="120" y1="120" x2={n.x} y2={n.y} className={styles.meshLine} />
            ))}
            {nodes.map((n) => (
                <rect key={`n${n.x}`} x={n.x - 9} y={n.y - 9} width="18" height="18" rx="4" fill={n.fill} className={styles.meshNode} />
            ))}
            <circle cx="120" cy="120" r="29" className={styles.meshCore} />
            <path d="M120 106l9 5v10l-9 5-9-5v-10zM111 111l9 5 9-5M120 116v10" className={styles.meshCube} />
            <text x="120" y="136" textAnchor="middle" className={styles.meshText}>
                CORE MESH
            </text>
        </svg>
    );
}

export default function ApplicationModernizationPage() {
    return (
        <div className={styles.page}>
            <div className={styles.panel}>
                {/* ---------- Breadcrumb ---------- */}
                <nav className={styles.crumbBar} aria-label="Breadcrumb">
                    <Link href="/">Home</Link>
                    <span aria-hidden="true">›</span>
                    <Link href={PARENT_HREF}>Digital Transformation Services</Link>
                    <span aria-hidden="true">›</span>
                    <span className={styles.crumbCurrent} aria-current="page">
                        Application Modernization
                    </span>
                </nav>

                {/* ---------- Hero ---------- */}
                <section className={styles.hero}>
                    <div className={styles.heroGrid}>
                        <div>
                            <span className={styles.eyebrowPill}>
                                <span className={styles.pillDot} />
                                APPLICATION MODERNIZATION
                            </span>
                            <h1 className={styles.heroTitle}>
                                Application Modernization Services for <span className={styles.gradText}>Scalable Enterprise Systems in the US &amp; UK</span>
                            </h1>
                            <p className={styles.heroCopy}>
                                Legacy applications drain budgets and slow every new initiative. Atlantech Global's application
                                modernization services help US and UK enterprises update, migrate or rebuild core systems so they scale,
                                integrate and perform the way the business needs, without disrupting the operations that depend on them
                                today.
                            </p>
                            <Link href="/contact" className={styles.solidBtn}>
                                Modernize Your Applications
                                <Ic name="external" />
                            </Link>
                        </div>
                        <div className={styles.heroCard}>
                            <div className={styles.heroImgWrap}>
                                <img
                                    className={styles.heroImg}
                                    src={asset(HERO_IMAGE)}
                                    alt="Cloud-native application modernization architecture for US and UK enterprises"
                                    width={892}
                                    height={558}
                                    fetchPriority="high"
                                />
                                <span className={styles.heroBadge}>
                                    <Ic name="badgeCheck" />
                                    CLOUD NATIVE FABRIC
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ---------- Approach ---------- */}
                <section className={`${styles.section} ${styles.white}`}>
                    <div className={styles.head}>
                        <p className={styles.eyebrow}>STRATEGIC PATHWAYS</p>
                        <h2 className={styles.title}>Choose the Right Application Modernization Approach</h2>
                        <p className={styles.leadInk}>
                            The right application modernization approach depends on each application's business value, technical
                            health and risk. Not every system needs a full rebuild; some simply need a new home, while others need
                            deeper change to their code or architecture.
                        </p>
                        <p className={styles.leadSm}>We match each application to one of five proven paths:</p>
                    </div>
                    <ol className={styles.approachGrid}>
                        {approaches.map((a, i) => (
                            <li key={a.title}>
                                <div className={styles.approachTop}>
                                    <span className={styles.bigNum}>{pad(i + 1)}</span>
                                    <span className={styles.tileWhite}>
                                        <Ic name={a.icon} />
                                    </span>
                                </div>
                                <h3>{a.title}</h3>
                                <p>{a.desc}</p>
                                {i < approaches.length - 1 && (
                                    <span className={styles.connector} aria-hidden="true">
                                        <Ic name="chevron" />
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </section>

                {/* ---------- Blueprint ---------- */}
                <section className={`${styles.section} ${styles.pale}`}>
                    <div className={`${styles.head} ${styles.headCenter}`}>
                        <p className={styles.eyebrow}>TRANSFORMATION BLUEPRINT</p>
                        <h2 className={styles.title}>Enterprise Application Modernization for Legacy Environments in the US &amp; UK</h2>
                        <p className={styles.lead}>{LEGACY_INTRO}</p>
                    </div>
                    <ul className={styles.blueprint}>
                        {challenges.map((ch, i) => (
                            <li key={ch.problem}>
                                <span className={styles.bpLeft}>
                                    <b>{pad(i + 1)}</b>
                                    {ch.problem}
                                </span>
                                <span className={styles.bpArrow}>
                                    <Ic name="arrow" />
                                </span>
                                <span className={styles.bpRight}>
                                    <Ic name="checkCircle" />
                                    {ch.fix}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ---------- Radial matrix ---------- */}
                <section className={`${styles.section} ${styles.white}`}>
                    <div className={`${styles.head} ${styles.headCenter}`}>
                        <p className={styles.eyebrow}>RADIAL ARCHITECTURE MATRIX</p>
                        <h2 className={styles.title}>Enterprise Application Modernization for Legacy Environments in the US &amp; UK</h2>
                        <p className={styles.lead}>{LEGACY_INTRO}</p>
                    </div>
                    <div className={styles.radial}>
                        <div className={styles.radialLeft}>
                            {challenges.slice(0, 2).map((ch, i) => (
                                <article className={styles.chCard} key={ch.problem}>
                                    <p className={styles.chHead}>
                                        <span className={styles.chNum}>{pad(i + 1)}</span>CHALLENGE
                                    </p>
                                    <h3>{ch.problem}</h3>
                                    <p className={styles.solution}>
                                        <Ic name="sync" />
                                        <span>
                                            <b>Solution:</b> {ch.solution}
                                        </span>
                                    </p>
                                </article>
                            ))}
                        </div>
                        <div className={styles.meshCol}>
                            <div className={styles.meshBox}>
                                <div className={styles.meshInner}>
                                    <MeshDiagram />
                                </div>
                            </div>
                            <p className={styles.meshCaption}>Decoupled Microservices &amp; API Integration Mesh</p>
                        </div>
                        <div className={styles.radialRight}>
                            {challenges.slice(2).map((ch, i) => (
                                <article className={styles.chCard} key={ch.problem}>
                                    <p className={styles.chHead}>
                                        <span className={styles.chNum}>{pad(i + 3)}</span>CHALLENGE
                                    </p>
                                    <h3>{ch.problem}</h3>
                                    <p className={styles.solution}>
                                        <Ic name="sync" />
                                        <span>
                                            <b>Solution:</b> {ch.solution}
                                        </span>
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------- Process ---------- */}
                <section className={`${styles.section} ${styles.pale}`}>
                    <div className={`${styles.head} ${styles.headWide}`}>
                        <p className={styles.eyebrow}>EXECUTION METHODOLOGY</p>
                        <h2 className={styles.title}>Our Application Modernization Process for US &amp; UK Enterprises</h2>
                    </div>
                    <ol className={styles.stepGrid}>
                        {steps.map((s, i) => (
                            <li key={s.title}>
                                <span className={`${styles.stepNum}${i === 0 ? ` ${styles.stepFirst}` : ""}${i === steps.length - 1 ? ` ${styles.stepLast}` : ""}`}>
                                    {pad(i + 1)}
                                </span>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* ---------- Benefits ---------- */}
                <section className={`${styles.section} ${styles.band}`}>
                    <div className={`${styles.head} ${styles.headSplit}`}>
                        <div>
                            <p className={styles.eyebrow}>STRATEGIC OUTCOMES</p>
                            <h2 className={styles.title}>Business Benefits of Application Modernization Services</h2>
                        </div>
                        <p className={styles.tagline}>Modernize today. Prepare for tomorrow.</p>
                    </div>
                    <ul className={styles.benefitGrid}>
                        {benefits.map((b) => (
                            <li key={b.text}>
                                <span className={styles.tileLav}>
                                    <Ic name={b.icon} />
                                </span>
                                <h3>{b.text}</h3>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ---------- FAQ ---------- */}
                <section className={`${styles.section} ${styles.white}`} id="faq">
                    <div className={styles.faqGrid}>
                        <div>
                            <span className={styles.advisoryPill}>
                                <Ic name="help" />
                                ARCHITECTURE ADVISORY
                            </span>
                            <h2 className={`${styles.title} ${styles.faqTitle}`}>Frequently Asked Questions About Application Modernization Services</h2>
                            <p className={styles.faqLead}>
                                What US and UK leaders ask before planning a modernization roadmap.
                            </p>
                            <aside className={styles.desk}>
                                <div className={styles.deskHead}>
                                    <span className={styles.deskIcon}>
                                        <Ic name="tree" />
                                    </span>
                                    <h3>Modernization Advisory</h3>
                                </div>
                                <p>Our architects provide assessment frameworks aligned with US and UK compliance requirements.</p>
                            </aside>
                        </div>
                        <ModernFaq items={faqs} />
                    </div>
                </section>
            </div>
        </div>
    );
}