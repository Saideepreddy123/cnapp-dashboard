import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import seed from '../data/dashboard.json';

const clone = (v) => JSON.parse(JSON.stringify(v));

export const useDashboard = create(
  persist(
    (set) => ({
      // Source of truth: categories -> widgets (seeded from dashboard.json)
      categories: clone(seed.categories),

      // UI state
      search: '',
      drawer: { open: false, categoryId: null },

      setSearch: (search) => set({ search }),
      openDrawer: (categoryId = null) => set({ drawer: { open: true, categoryId } }),
      closeDrawer: () => set({ drawer: { open: false, categoryId: null } }),

      // Cross icon on a widget card: hide it from its category
      removeWidget: (categoryId, widgetId) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === categoryId
              ? {
                  ...c,
                  widgets: c.widgets.map((w) =>
                    w.id === widgetId ? { ...w, visible: false } : w
                  ),
                }
              : c
          ),
        })),

      // Drawer "Confirm": draft = { [widgetId]: boolean }, pending = new custom widgets
      applyChanges: (draft, pending) =>
        set((s) => ({
          categories: s.categories.map((c) => ({
            ...c,
            widgets: [
              ...c.widgets.map((w) =>
                w.id in draft ? { ...w, visible: draft[w.id] } : w
              ),
              ...pending
                .filter((p) => p.categoryId === c.id)
                .map((p) => ({
                  id: p.id,
                  name: p.name,
                  text: p.text,
                  type: 'text',
                  visible: draft[p.id] ?? true,
                })),
            ],
          })),
        })),

      reset: () => set({ categories: clone(seed.categories), search: '' }),
    }),
    {
      name: 'cnapp-dashboard-v1',
      partialize: (s) => ({ categories: s.categories }),
    }
  )
);
