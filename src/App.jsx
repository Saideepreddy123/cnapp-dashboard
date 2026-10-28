import Topbar from './components/Topbar.jsx';
import DashboardHeader from './components/DashboardHeader.jsx';
import Category from './components/Category.jsx';
import AddWidgetDrawer from './components/AddWidgetDrawer.jsx';
import { useDashboard } from './store/useDashboard.js';

export default function App() {
  const categories = useDashboard((s) => s.categories);
  const drawerOpen = useDashboard((s) => s.drawer.open);

  return (
    <div className="app">
      <Topbar />
      <main className="page">
        <DashboardHeader />
        {categories.map((c) => (
          <Category key={c.id} category={c} />
        ))}
      </main>
      {drawerOpen && <AddWidgetDrawer />}
    </div>
  );
}
