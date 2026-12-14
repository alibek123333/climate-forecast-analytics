# Climate Forecast Analytics (Assignment 1)

Modular React frontend for viewing neural-network climate forecasts built on multimodal data
(weather stations, satellite imagery, ERA5 reanalysis, climate reports). Data comes from a mock API.

## Requirements
- Node.js 18+ (LTS) from https://nodejs.org

## Install and run
```
npm install
npm run dev
```
Open http://localhost:5173/

## Production build
```
npm run build
npm run preview
```

## Architecture
Feature-based architecture with Container/Presenter, Redux Toolkit and a shared layer.

```
src/
├── app/                 store.js (global state), events.js (shared events between features)
├── features/
│   ├── dashboard/       forecast chart + metrics
│   ├── experiments/     model experiments table, create experiment
│   └── dataSources/     modalities (data sources) list and toggles
└── shared/
    ├── api/             mockApi.js (mock REST API with delay and errors)
    ├── hooks/           useLoadOnMount
    └── components/      Layout, AsyncBoundary (loading / error / success)
```

- **Separation of concerns:** Container (state, logic) -> Presenter (UI only) -> slice (state updates) -> api (data access).
- **Async state:** every slice has `idle / loading / succeeded / failed`; errors show a Retry button.
- **Communication between independent features:** `experiments` dispatches `experimentSelected` (from `app/events.js`);
  `dashboard` reacts to it and loads the forecast of that model. Features never import each other.
- **Test errors:** press "Simulate API error" in the header, then open any page: the next request fails.
