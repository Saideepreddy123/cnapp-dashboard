import { useDashboard } from '../store/useDashboard.js';

export default function DashboardHeader() {
  const openDrawer = useDashboard((s) => s.openDrawer);
  const reset = useDashboard((s) => s.reset);

  const onReset = () => {
    if (window.confirm('Reset the dashboard to its default widgets?')) reset();
  };

  return (
    <div className="dash-header">
      <h1>CNAPP Dashboard</h1>
      <div className="dash-actions">
        <button className="btn-outline" onClick={() => openDrawer(null)}>
          Add Widget +
        </button>
        <button className="icon-btn" title="Reset to default" aria-label="Reset dashboard" onClick={onReset}>
          ↻
        </button>
        <label className="range">
          <span className="clock" aria-hidden="true">◔</span>
          <select defaultValue="2d" aria-label="Time range">
            <option value="2d">Last 2 days</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </label>
      </div>
    </div>
  );
}
