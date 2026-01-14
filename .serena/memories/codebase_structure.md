# Codebase Structure
- src/main.js: app bootstrap (Vue app + router)
- src/App.vue: top-level router-view, initializes theme
- src/router/index.js: routes + auth guard
- src/views/HomeView.vue: main UI layout
- src/components: UI modules (RightPanel, LeftPanel/OfficeMap, WaterTank, MetricsPanel, AdminPanel, MapEditor, LoginModal, ThemeToggle, etc.)
- src/composables: useTheme/useAuth
- src/stores: mapStore/equipmentStore (local state + localStorage), plus unused Pinia stores (loginUserModal/menu)
- src/style.css: Tailwind import + global utility styles
- public/index.html, vite.config.js for Vite config