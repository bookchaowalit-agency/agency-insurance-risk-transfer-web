// Hero artifact: an exposure heat map (likelihood × impact) whose hot cells are carried across to a layered
// transfer tower — retention at the base, then primary and excess layers, capital on top. Decorative only: no
// limit, premium, insurer or result is shown or implied.
const heat = (r: number, c: number) => Math.min(4, Math.max(0, r + c - 3));

export function TransferTower() {
  const cells = [0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3, 4].map((c) => ({ r, c })));
  return (
    <div className="tt-art" aria-hidden="true">
      <svg viewBox="0 0 480 250" focusable="false">
        <text x="12" y="128" className="tt-axis" transform="rotate(-90 12 128)" textAnchor="middle">LIKELIHOOD</text>
        <text x="128" y="246" className="tt-axis" textAnchor="middle">IMPACT</text>
        {cells.map(({ r, c }) => <rect key={`${r}${c}`} x={30 + c * 40} y={22 + (4 - r) * 40} width="36" height="36" rx="3" className={`tt-cell tt-h${heat(r, c)}`} />)}
        {[[3, 4], [4, 3], [4, 4], [2, 4]].map(([r, c]) => <circle key={`d${r}${c}`} cx={48 + c * 40} cy={40 + (4 - r) * 40} r="5" className="tt-dot" />)}
        <path d="M232 46 C 268 46 270 60 300 60" className="tt-flow" />
        <path d="M232 86 C 268 86 270 110 300 110" className="tt-flow" />
        <path d="M232 126 C 268 126 270 160 300 160" className="tt-flow" />
        <path d="M294 54 l8 6 -8 6 M294 104 l8 6 -8 6 M294 154 l8 6 -8 6" className="tt-head" />
        <rect x="312" y="22" width="150" height="36" rx="3" className="tt-layer tt-l4" /><text x="387" y="45" textAnchor="middle" className="tt-ltext tt-dark">CAPITAL</text>
        <rect x="312" y="64" width="150" height="44" rx="3" className="tt-layer tt-l3" /><text x="387" y="91" textAnchor="middle" className="tt-ltext tt-dark">EXCESS</text>
        <rect x="312" y="114" width="150" height="56" rx="3" className="tt-layer tt-l2" /><text x="387" y="147" textAnchor="middle" className="tt-ltext">PRIMARY</text>
        <rect x="312" y="176" width="150" height="40" rx="3" className="tt-layer tt-l1" /><text x="387" y="201" textAnchor="middle" className="tt-ltext">RETENTION</text>
        <path d="M470 22 V216 M466 22 H474 M466 216 H474" className="tt-brace" />
        <text x="387" y="240" textAnchor="middle" className="tt-axis">TRANSFER TOWER</text>
      </svg>
    </div>
  );
}
