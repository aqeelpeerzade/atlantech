import Link from "next/link";
import type { ReactNode } from "react";
import { CmsImg, CmsPage, T } from "@/components/cms/Cms";
import defaults from "@/content/pages/platforms.json";
import { getPageContent, pageMetadata } from "@/lib/cms/server";
import PlatformsFaq from "./platformsfaq";
import styles from "./page.module.css";

export const generateMetadata = () =>
  pageMetadata("platforms", {
    title: "Technology Platforms",
    description:
      "Technology platforms that power business growth: Adobe Commerce, Adobe Experience Platform, ERPNext, Google Cloud and Zoho, selected, implemented, integrated and optimized by Atlantech Global.",
    alternates: { canonical: "/platforms/" },
  });

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons = {
  grid: (
    <Icon>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </Icon>
  ),
  cart: (
    <Icon>
      <path d="M3 4h3l2.5 11h9L20 7H7M10 20h.01M17 20h.01M10 9l5 4M15 9l-5 4" />
    </Icon>
  ),
  heart: (
    <Icon>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </Icon>
  ),
  cloud: (
    <Icon>
      <path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 .5 9.5z" />
    </Icon>
  ),
  gear: (
    <Icon>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" />
    </Icon>
  ),
  hub: (
    <Icon>
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="12" cy="4" r="1.6" />
      <circle cx="4.5" cy="16.5" r="1.6" />
      <circle cx="19.5" cy="16.5" r="1.6" />
      <path d="M12 6v3.6M6 15.6l4-2.3M18 15.6l-4-2.3" />
    </Icon>
  ),
  bag: (
    <Icon>
      <path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0" />
    </Icon>
  ),
  panel: (
    <Icon>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01" strokeWidth="3" />
    </Icon>
  ),
  flowchart: (
    <Icon>
      <rect x="3" y="4" width="6" height="5" rx="1" />
      <rect x="15" y="4" width="6" height="5" rx="1" />
      <rect x="15" y="15" width="6" height="5" rx="1" />
      <path d="M9 6.5h6M18 9v6M6 9v8h9" />
    </Icon>
  ),
  cloudUsers: (
    <Icon>
      <path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 .5 9.5" />
      <circle cx="12" cy="15" r="1.6" />
      <path d="M9 20c0-1.7 1.3-2.6 3-2.6s3 .9 3 2.6" />
    </Icon>
  ),
  spark: (
    <Icon>
      <circle cx="12" cy="12" r="8" strokeDasharray="3 3" />
      <path d="M12 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
    </Icon>
  ),
  arrow: (
    <Icon>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  ),
  arrowDown: (
    <Icon>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </Icon>
  ),
  checkCircle: (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </Icon>
  ),
  checkBadge: (
    <Icon>
      <path d="M12 3l2.2 1.7 2.8-.2 1 2.6 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-1 2.6-2.8-.2L12 21l-2.2-1.7-2.8.2-1-2.6-2.4-1.5.8-2.7-.8-2.7L6 7.1l1-2.6 2.8.2z" />
      <path d="M9 12l2 2 4-4" />
    </Icon>
  ),
  doubleCheck: (
    <Icon>
      <path d="M3 12.5l3.5 3.5L12 9M10 15l1 1 8-9" />
    </Icon>
  ),
  store: (
    <Icon>
      <path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6" />
    </Icon>
  ),
  sparkLine: (
    <Icon>
      <path d="M3 17l5-5 4 3 6-7M19 4l.7 1.3L21 6l-1.3.7L19 8l-.7-1.3L17 6l1.3-.7z" />
    </Icon>
  ),
  org: (
    <Icon>
      <rect x="9" y="3" width="6" height="5" rx="1" />
      <rect x="3" y="16" width="6" height="5" rx="1" />
      <rect x="15" y="16" width="6" height="5" rx="1" />
      <path d="M12 8v4M6 16v-4h12v4" />
    </Icon>
  ),
  zoho: (
    <Icon>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2" />
      <path d="M9 9l-1-1M15 9l1-1M9 15l-1 1M15 15l1 1" />
    </Icon>
  ),
};

/** Icons, by position, of the alignment cards, platform cards and matrix rows. */
const alignmentIcons = [icons.grid, icons.cart, icons.heart, icons.cloud, icons.gear];
const platformIcons = [icons.bag, icons.panel, icons.flowchart, icons.cloudUsers, icons.spark];
const matrixIcons = [icons.store, icons.sparkLine, icons.org, icons.cloud, icons.zoho];
/** Where the five platform labels sit around the diagram (texts: integration.nodes). */
const nodePositions = [
  { x: 200, y: 52 },
  { x: 46, y: 104 },
  { x: 354, y: 104 },
  { x: 80, y: 290 },
  { x: 338, y: 290 },
];

const pad = (n: number) => String(n).padStart(2, "0");
const capKeys = ["capability1", "capability2", "capability3", "capability4"] as const;

function Topology({ nodes }: { nodes: number }) {
  return (
    <svg className={styles.topo} viewBox="0 0 400 330" role="img" aria-label="Five platforms connected through a central data fabric">
      <circle cx="200" cy="170" r="132" className={styles.topoOuter} />
      <circle cx="200" cy="170" r="86" className={styles.topoInner} />
      <g className={styles.topoLines}>
        <path d="M200 170V62" />
        <path d="M200 170L62 106" />
        <path d="M200 170L338 106" />
        <path d="M200 170L96 278" />
        <path d="M200 170L318 280" />
      </g>
      <rect x="150" y="120" width="100" height="100" rx="10" className={styles.topoCore} />
      <g transform="translate(188 138) scale(1.05)" className={styles.topoGlyph}>
        <circle cx="12" cy="12" r="2.4" />
        <circle cx="12" cy="4" r="1.6" />
        <circle cx="4.5" cy="16.5" r="1.6" />
        <circle cx="19.5" cy="16.5" r="1.6" />
        <path d="M12 6v3.6M6 15.6l4-2.3M18 15.6l-4-2.3" />
      </g>
      <text x="200" y="192" textAnchor="middle" className={styles.coreTitle}>
        <T k="integration.coreTitle" />
      </text>
      <text x="200" y="203" textAnchor="middle" className={styles.coreSub}>
        <T k="integration.coreSubtitle" />
      </text>
      {nodePositions.slice(0, nodes).map((n, i) => (
        <g key={i}>
          <rect x={n.x - 52} y={n.y - 13} width="104" height="26" rx="7" className={styles.topoNode} />
          <text x={n.x} y={n.y + 4} textAnchor="middle" className={styles.topoLabel}>
            <T k={`integration.nodes.${i}.text`} />
          </text>
        </g>
      ))}
    </svg>
  );
}

export default async function PlatformsPage() {
  const content = await getPageContent("platforms", defaults);

  return (
    <CmsPage slug="platforms" content={content}>
      <div className={styles.page}>
        {/* ---------- Hero ---------- */}
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.topRow}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link href="/">
                  <T k="hero.breadcrumbHome" />
                </Link>
                <span aria-hidden="true">/</span>
                <span className={styles.crumbCurrent} aria-current="page">
                  <T k="hero.breadcrumbCurrent" />
                </span>
              </nav>
              <span className={styles.eyebrowPill}>
                <span className={styles.pillDot} />
                <T k="hero.eyebrow" />
              </span>
            </div>

            <div className={styles.heroGrid}>
              <div>
                <h1 className={styles.heroTitle}>
                  <T k="hero.title" />
                </h1>
                <p className={styles.heroCopy}>
                  <T k="hero.text" />
                </p>
                <div className={styles.heroActions}>
                  <a href="#platforms" className={styles.primaryBtn}>
                    <T k="hero.button" />
                    {icons.arrowDown}
                  </a>
                  <span className={styles.certNote}>
                    {icons.checkBadge}
                    <T k="hero.certNote" />
                  </span>
                </div>
              </div>

              <div className={styles.heroArtCard}>
                <div className={styles.artHead}>
                  <span>
                    <span className={styles.pillDot} />
                    <T k="hero.imageLabel" />
                  </span>
                  <b>
                    <T k="hero.imageTag" />
                  </b>
                </div>
                <div className={styles.artBody}>
                  <CmsImg
                    k="hero.image"
                    altKey="hero.imageAlt"
                    width={1200}
                    height={800}
                    fetchPriority="high"
                    className={styles.heroSvg}
                    style={{ objectFit: "cover" }}
                  />
                  <span className={styles.enginesChip}>
                    {icons.hub}
                    <T k="hero.imageChip" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Capability alignment ---------- */}
        <section className={`${styles.section} ${styles.tintSection}`}>
          <div className="container">
            <div className={styles.centerHead}>
              <p className={styles.eyebrow}>
                <T k="alignment.eyebrow" />
              </p>
              <h2 className={styles.title}>
                <T k="alignment.title" />
              </h2>
              <p className={styles.lead}>
                <T k="alignment.text" />
              </p>
            </div>

            <ul className={styles.alignGrid}>
              {content.alignment.items.map((_, i) => (
                <li className={styles.alignCard} key={i}>
                  <span className={styles.iconTile}>{alignmentIcons[i % alignmentIcons.length]}</span>
                  <h3>
                    <T k={`alignment.items.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`alignment.items.${i}.text`} />
                  </p>
                  <span className={styles.alignTag}>
                    <T k={`alignment.items.${i}.tag`} /> {icons.arrow}
                  </span>
                </li>
              ))}
            </ul>

            <p className={styles.focusBox}>
              <T k="alignment.note" />
            </p>
          </div>
        </section>

        {/* ---------- Core platforms ---------- */}
        <section className={`${styles.section} ${styles.paleSection}`} id="platforms">
          <div className="container">
            <div className={styles.centerHead}>
              <p className={styles.eyebrow}>
                <T k="platforms.eyebrow" />
              </p>
              <h2 className={styles.title}>
                <T k="platforms.title" />
              </h2>
            </div>

            <ul className={styles.platGrid}>
              {content.platforms.items.map((p, i) => (
                <li className={styles.platCard} key={i}>
                  <div className={styles.platTop}>
                    <span className={styles.platChip}>
                      <T k={`platforms.items.${i}.chip`} />
                    </span>
                    <span className={styles.platIcon}>{platformIcons[i % platformIcons.length]}</span>
                  </div>
                  <h3>
                    <T k={`platforms.items.${i}.title`} />
                  </h3>
                  <p className={styles.platSub}>
                    <T k={`platforms.items.${i}.subtitle`} />
                  </p>
                  <p className={styles.platDesc}>
                    <T k={`platforms.items.${i}.text`} />
                  </p>
                  <p className={styles.capLabel}>
                    <T k="platforms.capabilitiesLabel" />
                  </p>
                  <ul className={styles.caps}>
                    {capKeys
                      .filter((key) => p[key])
                      .map((key) => (
                        <li key={key}>
                          <T k={`platforms.items.${i}.${key}`} />
                        </li>
                      ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Lifecycle ---------- */}
        <section className={`${styles.section} ${styles.tintSection}`}>
          <div className="container">
            <div className={styles.centerHead}>
              <p className={styles.eyebrow}>
                <T k="lifecycle.eyebrow" />
              </p>
              <h2 className={styles.title}>
                <T k="lifecycle.title" />
              </h2>
              <p className={styles.lead}>
                <T k="lifecycle.text" />
              </p>
              <p className={styles.includeLabel}>
                <T k="lifecycle.listLabel" />
              </p>
            </div>

            <ol className={styles.lifeGrid}>
              {content.lifecycle.steps.map((_, i, all) => (
                <li className={styles.lifeCard} key={i}>
                  <span className={styles.lifeNum}>{pad(i + 1)}</span>
                  <h3>
                    <T k={`lifecycle.steps.${i}.title`} />
                  </h3>
                  <p>
                    <T k={`lifecycle.steps.${i}.text`} />
                  </p>
                  <span className={styles.lifeFoot}>
                    <T k="lifecycle.phaseLabel" /> {pad(i + 1)}
                    {i === all.length - 1 ? icons.doubleCheck : icons.arrow}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Integration ---------- */}
        <section className={`${styles.section} ${styles.integrationSection}`}>
          <div className={`container ${styles.intGrid}`}>
            <div>
              <p className={styles.eyebrow}>
                <T k="integration.eyebrow" />
              </p>
              <h2 className={styles.title}>
                <T k="integration.title" />
              </h2>
              <p className={styles.lead}>
                <T k="integration.text" />
              </p>
              <p className={styles.canLabel}>
                <T k="integration.listLabel" />
              </p>
              <ul className={styles.benefits}>
                {content.integration.benefits.map((_, i) => (
                  <li key={i}>
                    <span className={styles.benefitIcon}>{icons.checkCircle}</span>
                    <T k={`integration.benefits.${i}.text`} />
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={styles.primaryBtn}>
                <T k="integration.button" />
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </Link>
            </div>

            <div className={styles.topoCard}>
              <div className={styles.topoHead}>
                <span>
                  <T k="integration.diagramLabel" />
                </span>
                <b>
                  <T k="integration.diagramTag" />
                </b>
              </div>
              <Topology nodes={content.integration.nodes.length} />
              <p className={styles.topoCaption}>
                <T k="integration.caption" />
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Matrix ---------- */}
        <section className={`${styles.section} ${styles.paleSection}`}>
          <div className="container">
            <div className={styles.centerHead}>
              <p className={styles.eyebrow}>
                <T k="matrix.eyebrow" />
              </p>
              <h2 className={styles.title}>
                <T k="matrix.title" />
              </h2>
              <p className={styles.lead}>
                <T k="matrix.text" />
              </p>
            </div>

            <div className={styles.matrix}>
              <div className={styles.matrixHead}>
                <span>
                  <T k="matrix.needHeading" />
                </span>
                <span>
                  <T k="matrix.platformHeading" />
                </span>
              </div>
              <ul>
                {content.matrix.rows.map((_, i) => (
                  <li key={i}>
                    <span>
                      <T k={`matrix.rows.${i}.need`} />
                    </span>
                    <span className={styles.platPill}>
                      {matrixIcons[i % matrixIcons.length]}
                      <T k={`matrix.rows.${i}.platform`} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className={styles.matrixNote}>
              <T k="matrix.note" />
            </p>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className={`${styles.section} ${styles.tintSection}`} id="faq">
          <div className="container">
            <div className={styles.centerHead}>
              <p className={styles.eyebrow}>
                <T k="faq.eyebrow" />
              </p>
              <h2 className={styles.title}>
                <T k="faq.title" />
              </h2>
            </div>
            <PlatformsFaq />
          </div>
        </section>
      </div>
    </CmsPage>
  );
}
