// Brand mark: one hot risk cell leaving a 3×3 matrix along a transfer arrow. Decorative only; replaces the round
// number badge the agency sites used to share.
export function SiteMark({ className = '' }: Readonly<{ className?: string }>) {
  const cells = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ r, c })));
  return (
    <span className={`site-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        {cells.map(({ r, c }) => <rect key={`${r}${c}`} x={3 + c * 11} y={11 + r * 11} width="9" height="9" rx="1.5" className={r === 0 && c === 2 ? 'mk-hot' : 'mk-cell'} />)}
        <path className="mk-arrow" d="M30 15 C40 15 44 9 44 3 M39 4 L44 2 L46 7" />
      </svg>
    </span>
  );
}
