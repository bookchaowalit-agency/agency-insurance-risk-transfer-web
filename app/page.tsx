import Link from 'next/link';
import type { ReactNode } from 'react';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';
import { SiteMark } from '@/components/site-mark';
import { TransferTower } from '@/components/transfer-tower';

// Page structure: matrix-led. The hero artifact grows into a 3×3 risk matrix that is the page's overview and
// navigation; below, every content piece is a cell placed on the same grid (rows EXPOSURE / CAPITAL / TRANSFER,
// columns 1-3) on desktop, and stacked in reading order on mobile.

type Cell = Readonly<{ code: string; id: string; label: string; area: string; hot?: boolean }>;

const rows = ['EXPOSURE', 'CAPITAL', 'TRANSFER'] as const;

const cells: readonly Cell[] = [
  { code: 'A1', id: 'brief', label: 'สำหรับใคร', area: 'a1' },
  { code: 'A2', id: 'problem', label: 'โจทย์', area: 'a2' },
  { code: 'A3', id: 'offer', label: 'เริ่มจาก', area: 'a3', hot: true },
  { code: 'B1', id: 'scope', label: 'ขอบเขตตั้งต้น', area: 'b1' },
  { code: 'B2', id: 'asset', label: 'สิ่งที่ต้อง build', area: 'b2', hot: true },
  { code: 'B3', id: 'fit', label: 'fit ตอนนี้', area: 'b3' },
  { code: 'C1–C2', id: 'flow', label: 'ขั้นตอนทำงาน', area: 'c1', hot: true },
  { code: 'C3', id: 'readiness', label: 'สถานะ', area: 'c3' },
];

const cell = (id: string) => cells.find((item) => item.id === id)!;

function MatrixNav() {
  return (
    <nav className="matrix-nav" aria-label="แผนผังหน้า">
      <span className="matrix-axis matrix-axis-corner" aria-hidden="true" />
      {[1, 2, 3].map((column) => <span key={column} className="matrix-axis matrix-axis-col" aria-hidden="true">{column}</span>)}
      {rows.map((row, index) => <span key={row} className={`matrix-axis matrix-axis-row matrix-axis-row-${index + 1}`} aria-hidden="true"><span className="matrix-turn">{row}</span></span>)}
      {cells.map((item) => (
        <a key={item.id} href={`#${item.id}`} className={`matrix-link matrix-${item.area}${item.hot ? ' is-hot' : ''}`}>
          <span className="matrix-code">{item.code}</span>
          <span className="matrix-label"><LangText text={item.label} /></span>
        </a>
      ))}
    </nav>
  );
}

function Tile({ id, labelledBy, className, children }: Readonly<{ id: string; labelledBy?: string; className?: string; children: ReactNode }>) {
  const item = cell(id);
  const classes = `matrix-tile matrix-${item.area}${item.hot ? ' is-hot' : ''}${className ? ` ${className}` : ''}`;
  const tag = <p className="matrix-tag" aria-hidden="true">{item.code}</p>;
  return labelledBy
    ? <section id={id} className={classes} aria-labelledby={labelledBy}>{tag}{children}</section>
    : <div id={id} className={classes}>{tag}{children}</div>;
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;

  return (
    <div className={`site-shell archetype-${site.design.archetype} matrix-page`} data-site={site.slug}>
      <header className="site-header">
        <a className="brand" href="#top">
          <SiteMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก" className="matrix-segnav"><a href="#offer"><i aria-hidden="true" className="seg-h1" />ขอบเขต</a><a href="#readiness"><i aria-hidden="true" className="seg-h2" />ความพร้อม</a><Link href={servicePath}><i aria-hidden="true" className="seg-h3" />บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main matrix-main">
        <section id="top" className="matrix-hero" aria-labelledby="matrix-title">
          <div className="matrix-hero-copy">
            <h1 id="matrix-title"><LangText text={site.promise} /></h1>
            <p className="hero-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the readiness note below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note">{site.fit}</p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
            <TransferTower />
          </div>
          <div className="matrix-hero-art">
            <MatrixNav />
            <p className="matrix-legend" aria-hidden="true"><strong>EXPOSURE / CAPITAL / TRANSFER</strong><span>DATA BEFORE STRUCTURE</span></p>
            <p className="artifact-caption" lang="en">{site.design.artifactCaption}</p>
          </div>
        </section>

        <div className="matrix-board">
          {rows.map((row, index) => <span key={row} className={`matrix-gutter matrix-gutter-${index + 1}`} aria-hidden="true"><span className="matrix-turn">{row}</span></span>)}

          <Tile id="brief">
            <p className="matrix-label-line">สำหรับใคร</p>
            <p className="matrix-value"><LangText text={site.buyer} /></p>
          </Tile>

          <Tile id="problem" labelledBy="problem-title">
            <h2 id="problem-title" className="matrix-heat-head"><span className="heat-scale" aria-hidden="true"><i /><i /><i /><i /><i /></span>โจทย์ที่ต้องทำให้เห็นชัด</h2>
            <p className="matrix-text">{site.problem}</p>
          </Tile>

          <Tile id="offer" labelledBy="offer-title">
            <p className="matrix-label-line">เริ่มจาก</p>
            <h2 id="offer-title"><LangText text={site.offer} /></h2>
            <p className="matrix-text"><LangText text={site.offerDetail} /></p>
          </Tile>

          <Tile id="scope">
            <p className="matrix-label-line">ขอบเขตตั้งต้น</p>
            <ul className="matrix-scope">{site.scope.map((item) => <li key={item}><LangText text={item} /></li>)}</ul>
          </Tile>

          <Tile id="asset">
            <p className="matrix-label-line">สิ่งที่ต้อง build</p>
            <p className="matrix-value"><LangText text={site.asset} /></p>
          </Tile>

          <Tile id="fit">
            <p className="matrix-label-line">fit ตอนนี้</p>
            <p className="matrix-text"><LangText text={site.fit} /></p>
          </Tile>

          <Tile id="flow" labelledBy="flow-title" className="flow-section">
            <h2 id="flow-title">ขั้นตอนทำงาน</h2>
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </Tile>

          <Tile id="readiness" labelledBy="readiness-title" className="matrix-readiness">
            <h2 id="readiness-title">สถานะที่พูดได้ตรง ๆ</h2>
            <p className="matrix-text">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
            <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
          </Tile>
        </div>

        <footer className="site-footer matrix-footer"><span className="matrix-footer-name"><SiteMark className="site-mark-sm" />SE / {site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
