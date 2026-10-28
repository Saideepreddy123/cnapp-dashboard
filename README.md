# CNAPP Dashboard

A dynamic dashboard built with **React 18 + Vite** and **Zustand** (state management, persisted to `localStorage`).

## Features (mapped to the assignment)

| # | Requirement | Where |
|---|-------------|-------|
| 1 | JSON describing categories, each with multiple widgets | `src/data/dashboard.json` |
| 2 | Add / remove widgets in a category | `src/store/useDashboard.js` (`applyChanges`, `removeWidget`) |
| 3 | Widgets show placeholder text (plus sample donut / bar charts) | `src/components/WidgetCard.jsx` |
| 4 | **+ Add Widget** lets you enter a widget name and text and adds it to that category | `src/components/AddWidgetDrawer.jsx` (form at the bottom of the drawer) |
| 5 | Cross icon on each widget, or uncheck it in the Add Widget drawer | `WidgetCard.jsx`, `AddWidgetDrawer.jsx` |
| 6 | Search across the list of all widgets | Search box in the drawer (searches every category); the top "Search anything..." bar filters widgets on the dashboard |

Changes are saved in the browser (`localStorage`), so they survive a refresh. The reset button (↻) next to the time range restores the defaults from the JSON.

## Run locally (macOS)

1. **Install Node.js (v18 or newer).** Check first:
   ```bash
   node -v
   ```
   If it is missing, install it with Homebrew (`brew install node`) or download the LTS installer from https://nodejs.org.
2. **Unzip the project** and open Terminal in that folder:
   ```bash
   cd path/to/cnapp-dashboard
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the dev server:**
   ```bash
   npm run dev
   ```
5. **Open** http://localhost:5173 in your browser.

Production build (optional):
```bash
npm run build
npm run preview
```

## How to use

- Click **+ Add Widget** inside a category (or **Add Widget +** at the top) to open the drawer.
- Switch tabs (CSPM / CWPP / Image / Ticket), tick or untick widgets, then press **Confirm** (**Cancel** discards).
- To create a new widget, type a name and text in the form at the bottom of the drawer, click **+ Add to <tab>**, then **Confirm**.
- Click the **×** on any widget card to remove it.
- Type in the drawer's search box to find a widget across all categories.

## JSON shape

```json
{
  "categories": [
    {
      "id": "cspm",
      "tab": "CSPM",
      "name": "CSPM Executive Dashboard",
      "widgets": [
        { "id": "cloud-accounts", "name": "Cloud Accounts", "text": "...", "type": "donut", "visible": true, "data": { } }
      ]
    }
  ]
}
```

`visible: true` means the widget is on the dashboard; `false` means it is available in the Add Widget list but hidden. `type` is one of `text`, `donut`, `stackedBar`, `empty`.

## Project structure

```
src/
  App.jsx
  main.jsx
  styles.css
  data/dashboard.json
  store/useDashboard.js
  components/
    Topbar.jsx
    DashboardHeader.jsx
    Category.jsx
    WidgetCard.jsx
    AddWidgetDrawer.jsx
    Donut.jsx
    StackedBar.jsx
```

## Pushing to GitHub

```bash
git init
git add .
git commit -m "CNAPP dashboard assignment"
git branch -M main
git remote add origin https://github.com/<your-username>/cnapp-dashboard.git
git push -u origin main
```
