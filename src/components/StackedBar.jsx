export default function StackedBar({ data }) {
  const { total, totalLabel, segments } = data;
  const sum = segments.reduce((a, s) => a + s.value, 0) || 1;

  return (
    <div className="stacked">
      <p className="stacked-total">
        <strong>{total}</strong> <span>{totalLabel}</span>
      </p>
      <div className="bar" role="img" aria-label={`${total} ${totalLabel}`}>
        {segments.map((s) => (
          <div key={s.label} style={{ width: `${(s.value / sum) * 100}%`, background: s.color }} />
        ))}
      </div>
      <ul className="legend grid2">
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
