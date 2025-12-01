# Warehouse Automation React

Simple React demo for a warehouse robots dashboard with tasks and inventory.

Features
- Robots overview (card UI) with search, advanced filters, pagination and 2D map.
- Tasks manager: create tasks, assign robots (available only), active/completed lists, search & pagination.
- Inventory view: list items, low-stock highlighting, search & pagination, stock distribution sidebar.
- Dark / Light theme toggle (persisted in localStorage).
- Small, accessible UI with responsive layout.

Quick start
1. npm install
2. npm start
3. Open http://localhost:3000

Theme
- Use the "Light"/"Dark" toggle in the header. Theme state is stored in localStorage (key `wa_theme`).

Main files (paths are relative to project root)
- package.json — project metadata & scripts
- public/index.html — app root element
- src/index.js — React entry
- src/index.css — global styles, light and dark variables (update here for theming)
- src/App.js — main app component, view switcher (Cards / Tasks / Inventory), filters, map
- src/data/robots.js — mock robot data
- src/data/inventory.js — mock inventory data

Components (src/components)
- RobotCard/RobotCard.js + RobotCard.css — robot card UI
- StatusChart.js — small distribution chart
- SearchBar.js — simple search input
- Pagination.js — generic pagination UI
- TaskManager.js — page wrapper combining TaskList & TaskForm
- TaskForm.js — create task form (assign robot optional)
- TaskList.js / TaskItem.js — active/completed lists and controls
- TaskManager.css — task-specific styles
- InventoryManager.js — inventory page wrapper
- InventoryList.js / InventoryItem.js — inventory list and item card (low stock)
- MapView.js — simple 2D warehouse map
- Filters.js — advanced filter controls
- ThemeToggle.js — theme switcher (stores selection in localStorage)

Notes & fixes done
- Cleaned and centralised styling in src/index.css for consistent card appearance and dark mode.
- Fixed InventoryItem bug (undefined `low` variable) and improved layout.
- Provided TaskManager.css to remove nested/CSS syntax issues.
- ThemeToggle sets `document.documentElement.classList.add('dark')` so dark vars apply.

If you want:
- Add framer-motion animations (npm i framer-motion) — I can add example transitions.
- Add Three.js 3D view (npm i three @react-three/fiber) — I can scaffold.
- Persist tasks/inventory in localStorage — I can implement.

Commands
- Start dev server: npm start
- Build production: npm run build

Report any runtime errors (copy-full terminal output) and I will provide targeted fixes.