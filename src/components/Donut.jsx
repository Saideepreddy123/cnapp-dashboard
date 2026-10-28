export default function Donut({ data }) {
  const { total, segments } = data;
  const sum = segments.reduce((a, s) => a + s.value, 0) || 1;
  const r = 40;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 100 100" width="130" height="130" role="img" aria-label={`Total ${total}`}>
        <g transform="rotate(-90 50 50)">
          {segments.map((s) => {
            const len = (s.value / sum) * c;
            const el = (
              <circle
                key={s.label}
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="13"
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
        </g>
        <text x="50" y="49" textAnchor="middle" className="donut-total">{total}</text>
        <text x="50" y="59" textAnchor="middle" className="donut-sub">Total</text>
      </svg>
      <ul className="legend">
        {segments.map((s) => (
          <li key={s.label}>
            <i style={{ background: s.color }} />
            {s.label} ({s.value})
          </li>
        ))}
      </ul>
    </div>
  );
}
