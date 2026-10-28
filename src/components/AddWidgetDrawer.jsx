import { useEffect, useMemo, useState } from 'react';
import { useDashboard } from '../store/useDashboard.js';

const newId = () => `w-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export default function AddWidgetDrawer() {
  const categories = useDashboard((s) => s.categories);
  const initialTab = useDashboard((s) => s.drawer.categoryId);
  const closeDrawer = useDashboard((s) => s.closeDrawer);
  const applyChanges = useDashboard((s) => s.applyChanges);

  const [tab, setTab] = useState(initialTab ?? categories[0].id);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState({}); // { widgetId: boolean }
  const [pending, setPending] = useState([]); // new custom widgets, not yet saved
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeDrawer();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeDrawer]);

  // Flat list of every widget (existing + pending) across all categories
  const all = useMemo(
    () =>
      categories.flatMap((c) =>
        [...c.widgets, ...pending.filter((p) => p.categoryId === c.id).map((p) => ({ ...p, visible: true }))].map(
          (w) => ({ ...w, categoryId: c.id, tab: c.tab })
        )
      ),
    [categories, pending]
  );

  const q = query.trim().toLowerCase();
  const list = q
    ? all.filter((w) => `${w.name} ${w.text}`.toLowerCase().includes(q)) // search across ALL widgets
    : all.filter((w) => w.categoryId === tab);

  const isChecked = (w) => draft[w.id] ?? w.visible;
  const toggle = (w) => setDraft((d) => ({ ...d, [w.id]: !isChecked(w) }));

  const addCustom = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setPending((p) => [...p, { id: newId(), categoryId: tab, name: name.trim(), text: text.trim() }]);
    setName('');
    setText('');
    setQuery('');
  };

  const confirm = () => {
    applyChanges(draft, pending);
    closeDrawer();
  };

  const currentCategory = categories.find((c) => c.id === tab);

  return (
    <div className="overlay" onClick={closeDrawer}>
      <aside className="drawer" role="dialog" aria-label="Add Widget" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <span>Add Widget</span>
          <button aria-label="Close" onClick={closeDrawer}>×</button>
        </div>

        <div className="drawer-body">
          <p className="lead">Personalise your dashboard by adding the following widget</p>

          <input
            className="drawer-search"
            type="search"
            placeholder="Search all widgets..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {!q && (
            <div className="tabs" role="tablist">
              {categories.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={tab === c.id}
                  className={tab === c.id ? 'tab active' : 'tab'}
                  onClick={() => setTab(c.id)}
                >
                  {c.tab}
                </button>
              ))}
            </div>
          )}

          <ul className="checklist">
            {list.map((w) => (
              <li key={w.id}>
                <label>
                  <input type="checkbox" checked={isChecked(w)} onChange={() => toggle(w)} />
                  <span>{w.name}</span>
                  {q && <em className="tag">{w.tab}</em>}
                </label>
              </li>
            ))}
            {list.length === 0 && <li className="muted">No widgets found.</li>}
          </ul>

          {!q && (
            <form className="custom" onSubmit={addCustom}>
              <h4>Create a new widget in {currentCategory?.name}</h4>
              <input
                placeholder="Widget name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="Widget name"
              />
              <textarea
                placeholder="Widget text"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Widget text"
              />
              <button type="submit" className="btn-outline" disabled={!name.trim()}>
                + Add to {currentCategory?.tab}
              </button>
            </form>
          )}
        </div>

        <div className="drawer-foot">
          <button className="btn-cancel" onClick={closeDrawer}>Cancel</button>
          <button className="btn-confirm" onClick={confirm}>Confirm</button>
        </div>
      </aside>
    </div>
  );
}
