# Insurance & Risk Transfer — Risk matrix and transfer map

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Insurance & Risk Transfer และใช้ visual world เฉพาะของ vertical นี้: violet / lilac / pink signal

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Page structure

หน้าแรก **นำด้วย risk matrix 3×3** (ไม่ใช่โครงหน้าเดียวกับอีก 11 vertical): matrix ใน hero เป็นทั้งภาพรวมและเมนูของหน้า แล้วเนื้อหาทุกชิ้นวางเป็นช่องบน grid เดียวกันด้านล่าง

- แถว `EXPOSURE / CAPITAL / TRANSFER` (A/B/C) × คอลัมน์ 1–3; ช่องทแยง A3, B2, C1 เป็นสีชมพูเหมือน artifact เดิม
- **Hero**: promise (h1), thesis, CTA, ป้ายยังไม่เปิดรับงาน + fit, ลิงก์ service page; ขวาเป็น `<nav aria-label="แผนผังหน้า">` 8 ช่องลิงก์ไปแต่ละส่วน + `EXPOSURE / CAPITAL / TRANSFER`, `DATA BEFORE STRUCTURE` และ caption
- **Board**: A1 สำหรับใคร (buyer) · A2 โจทย์ (problem, h2) · A3 offer + offerDetail (`#offer`) · B1 scope · B2 asset · B3 fit · C1–C2 ขั้นตอนทำงาน (FlowDiagram, `#flow`) · C3 readiness (`#readiness`) พร้อมลิงก์ portfolio
- จอกว้าง: วางตาม grid มีป้ายแถวแนวตั้งด้านซ้าย; ≤900px เป็น 2 คอลัมน์; ≤650px เรียงคอลัมน์เดียวตามลำดับอ่าน (matrix ใน hero ยังเป็น 3×3)
- CSS อยู่ใต้ `.matrix-page` ใน `app/globals.css` หน้า service ไม่เปลี่ยน


## Identity (round 2, 2026-12-11)

Own mark, header, nav, button, heading style and hero drawing, so the site no longer shares the agency number box, nav, button and the repeated heading style.

- **Mark**: a 3×3 matrix whose hot cell leaves along a transfer arrow, `components/site-mark.tsx` (also service pages, footer).
- **Type**: headings and the brand switch to Noto Serif Thai (the other dark agency sites set sans).
- **Header / footer**: the edge is drawn as a row of matrix cells. **Nav**: a segmented control on the panel, each segment with a heat dot (low → high). **Button**: pink cell with leaf corners (0 18px 0 18px); the readiness card and its link share the leaf corners.
- **Headings**: the problem heading carries a five-step heat scale; cell codes sit in leaf-cornered tags.
- **Hero artifact**: `components/transfer-tower.tsx` under the hero copy — a 5×5 likelihood × impact heat map whose hot cells flow to a transfer tower (RETENTION / PRIMARY / EXCESS / CAPITAL). No limits, premiums or insurers are shown. The 3×3 matrix nav stays the page overview.

## Signature artifact

Future capability preview — not an insurer, broker or underwriter.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#201832` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#2c2145` | panel (`--panel`) |
| `--color-fg` | `#f3efff` | ตัวอักษรหลัก (`--ink`) 15.02:1 บนพื้นหลัง |
| `--color-fg-muted` | `#c1b4d8` | ตัวอักษรรอง (`--muted`) 8.71:1 บนพื้นหลัง, 7.65:1 บน panel |
| `--color-accent` | `#ec83d1` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#201832` | ตัวอักษรบนพื้นสีเน้น 7.05:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#5b4b7d` | เส้น (`--line`) |
| `--color-focus` | `#ec83d1` | focus ring และเส้น 7.05:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

`--accent-text` `#ec83d1` (สีเน้นเมื่อใช้เป็นตัวอักษร) 7.05:1 บนพื้นหลัง, 6.19:1 บน panel

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี
