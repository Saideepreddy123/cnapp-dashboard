import { useDashboard } from '../store/useDashboard.js';
import Donut from './Donut.jsx';
import StackedBar from './StackedBar.jsx';

function Body({ widget }) {
  switch (widget.type) {
    case 'donut':
      return <Donut data={widget.data} />;
    case 'stackedBar':
      return <StackedBar data={widget.data} />;
    case 'empty':
      return (
        <div className="empty">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#c4c9d4" strokeWidth="1.4">
            <path d="M3 20h18M6 20v-6M10 20v-9M14 20v-5M18 20v-12" />
            <path d="M4 10l5-4 4 3 7-6" />
          </svg>
          <span>No Graph data available!</span>
        </div>
      );
    default:
      return <p className="widget-text">{widget.text || 'No content.'}</p>;
  }
}

export default function WidgetCard({ categoryId, widget }) {
  const removeWidget = useDashboard((s) => s.removeWidget);

  return (
    <article className="card widget">
      <header>
        <h3>{widget.name}</h3>
        <button
          className="remove"
          aria-label={`Remove ${widget.name}`}
          title="Remove widget"
          onClick={() => removeWidget(categoryId, widget.id)}
        >
          ×
        </button>
      </header>
      <Body widget={widget} />
    </article>
  );
}
