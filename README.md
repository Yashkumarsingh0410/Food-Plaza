# Food Plaza — React Project

Short description
This is a React-based food-ordering frontend (Food Plaza) built with a component-based architecture, client-side routing, lazy loading for heavy components, and Redux for global state. The project uses Parcel for bundling (parcel cache present) and is prepared for deployment via Vercel.

Quick links
- Project root: [package.json](package.json)  
- App entry / layout: [`AppLayout`](src/app.js) — [src/app.js](src/app.js)  
- Main pages / components:
  - [`About`](src/components/About.js) — [src/components/About.js](src/components/About.js)  
  - [`Profile` (class)](src/components/ProfileClass.js) — [src/components/ProfileClass.js](src/components/ProfileClass.js)  
  - [`Cart`](src/components/Cart.js) (lazy) — [src/components/Cart.js](src/components/Cart.js)  
  - Header: [src/components/Header.js](src/components/Header.js)  
  - Body: [src/components/Body.js](src/components/Body.js)  
  - Footer: [src/components/Footer.js](src/components/Footer.js)  
  - Contact: [src/components/Contact.js](src/components/Contact.js)  
  - RestaurantMenu: [src/components/RestaurantMenu.js](src/components/RestaurantMenu.js)  
  - Error page: [src/components/Error.js](src/components/Error.js)  
  - Shimmer: [src/components/Shimmer.js](src/components/Shimmer.js)  
  - SearchBox: [src/components/SearchBox.js](src/components/SearchBox.js)  
  - RestaurantCollectionsInfo (lazy): [src/components/RestaurantCollectionsInfo.js](src/components/RestaurantCollectionsInfo.js)
- Utils & state:
  - [`UserContext`](src/utils/UserContext.js) — [src/utils/UserContext.js](src/utils/UserContext.js)  
  - Redux store: [`store`](src/utils/store.js) — [src/utils/store.js](src/utils/store.js)  
  - Location/City contexts: [src/utils/LocationContext.js](src/utils/LocationContext.js), [src/utils/CityContext.js](src/utils/CityContext.js)
- Static & config:
  - index html: [index.html](index.html)  
  - styles: [index.css](index.css)  
  - vercel config: [vercel.json](vercel.json)  
  - assets (images): [src/assets/img](src/assets/img)

Requirements
- Node.js (v14+ recommended)
- npm (or yarn)
- Internet access for third-party APIs used at runtime (the project fetches GitHub user data in class profile component)

Installation & development
1. Install dependencies:
   npm install
2. Start dev server — check available scripts in [package.json](package.json). Common commands:
   - npm run dev
   - npm start
3. Build for production:
   npm run build
If you are unsure which scripts exist, open [package.json](package.json).

Architecture overview
- src/app.js defines the router and the application layout (see [`AppLayout`](src/app.js)). It uses:
  - React Router (`createBrowserRouter`, `RouterProvider`, `Outlet`) for nested routes.
  - React.lazy + Suspense for heavy/lazy components such as [`Cart`](src/components/Cart.js) and `RestaurantCollectionsInfo`.
  - Context providers: [`UserContext`](src/utils/UserContext.js), `LocationContext`, `CityContext`.
  - Redux Provider wraps the app with [`store`](src/utils/store.js).
- Components are in [src/components](src/components). Notable patterns:
  - Class components with lifecycle methods (e.g., [`About`](src/components/About.js), [`Profile`](src/components/ProfileClass.js)).
  - Functional components and hooks elsewhere (e.g., `AppLayout` uses useState).
  - Routing: `About` renders nested route `Profile` via `<Outlet />` and toggles profile view.
- Assets live in [src/assets/img](src/assets/img) and are referenced in components (example: a burger image used in `About`).

Key details & usage notes
- About component: [`About`](src/components/About.js) is a class component that toggles a nested profile route and uses `UserContext.Consumer` to display the current user.
- Profile class: [`Profile`](src/components/ProfileClass.js) demonstrates lifecycle usage including async fetch on mount (calls GitHub API) and local state for profile data.
- Lazy loading: Large features (cart, collections info) are loaded with React.lazy in [src/app.js](src/app.js) for faster initial render.
- Redux: Global state is managed via [`store`](src/utils/store.js) and exposed with `Provider` in [src/app.js](src/app.js).
- Routing: Main routing logic is in [src/app.js](src/app.js) and relies on react-router-dom.

Testing
- There are no explicit tests in the workspace snapshot. If you add tests, consider:
  - Jest + React Testing Library for components
  - Redux store unit tests for reducers/selectors
  - E2E: Cypress for critical user flows

Deployment
- Vercel config is present: [vercel.json](vercel.json). Typical deployment:
  - Build the app: npm run build
  - Deploy the output (dist or build folder) on Vercel — verify `vercel.json` settings in [vercel.json](vercel.json).

Common troubleshooting
- If bundling issues appear, clear Parcel cache (.parcel-cache) and rebuild:
  rm -rf .parcel-cache
  npm run build
- If a component import fails, check file names under [src/components](src/components) and update import paths in [src/app.js](src/app.js).

Contributing
- Fork, implement feature/fix on a branch, open a PR with description and screenshots where applicable.
- Keep components small and use contexts or Redux for cross-cutting state.

Important files (quick)
- [package.json](package.json) — scripts & deps  
- [index.html](index.html) — app HTML entry  
- [index.css](index.css) — base styles  
- [src/app.js](src/app.js) — router + layout (`AppLayout`)  
- [src/components/About.js](src/components/About.js) — about page (class component) (`About`)  
- [src/components/ProfileClass.js](src/components/ProfileClass.js) — class profile (`Profile`)  
- [src/utils/UserContext.js](src/utils/UserContext.js) — user context  
- [src/utils/store.js](src/utils/store.js) — Redux store  
- [vercel.json](vercel.json) — deployment config

License
- No license file detected; add LICENSE if you plan to open-source the project.

If you want, I can:
- generate a shorter README variant for npm package publication,
- add example scripts to [package.json](package.json), or
- scaffold basic tests for a few components.
