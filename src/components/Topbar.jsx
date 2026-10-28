import { useDashboard } from '../store/useDashboard.js';

export default function Topbar() {
  const search = useDashboard((s) => s.search);
  const setSearch = useDashboard((s) => s.setSearch);

  return (
    <header className="topbar">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <span>Home</span>
        <span className="sep">&gt;</span>
        <strong>Dashboard V2</strong>
      </nav>
      <div className="searchbox">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          type="search"
          placeholder="Search anything..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search widgets on the dashboard"
        />
      </div>
      <div className="topbar-right" aria-hidden="true">
        <span className="avatar" />
      </div>
    </header>
  );
}
