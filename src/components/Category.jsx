import WidgetCard from './WidgetCard.jsx';
import { useDashboard } from '../store/useDashboard.js';

export default function Category({ category }) {
  const search = useDashboard((s) => s.search).trim().toLowerCase();
  const openDrawer = useDashboard((s) => s.openDrawer);

  const visible = category.widgets.filter(
    (w) =>
      w.visible &&
      (!search || `${w.name} ${w.text}`.toLowerCase().includes(search))
  );

  return (
    <section className="category">
      <h2>{category.name}:</h2>
      <div className="grid">
        {visible.map((w) => (
          <WidgetCard key={w.id} categoryId={category.id} widget={w} />
        ))}
        <button className="card add-card" onClick={() => openDrawer(category.id)}>
          <span>+ Add Widget</span>
        </button>
      </div>
      {search && visible.length === 0 && (
        <p className="muted">No widgets in this category match "{search}".</p>
      )}
    </section>
  );
}
