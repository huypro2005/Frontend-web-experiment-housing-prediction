# Ho Chi Minh City Real Estate Price Prediction — Frontend

A Single Page Application (SPA) for predicting real estate prices in Ho Chi Minh City. Built with React 18, TypeScript, and Tailwind CSS. Connects to a FastAPI backend running at `http://localhost:8000`.

---

## Tech Stack

| Library | Purpose |
|---|---|
| React 18 + TypeScript | UI framework |
| Vite | Build tool / dev server |
| Tailwind CSS v4 | Styling |
| React Router v6 | Client-side routing |
| TanStack Query (React Query) | Data fetching & caching |
| Recharts | Charts and data visualization |
| Axios | HTTP client |
| PapaParse | CSV parsing (scatter plot data) |

---

## Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later
- The **FastAPI backend** running at `http://localhost:8000`

> The backend must have CORS enabled for `http://localhost:5173`. Add this to your FastAPI `main.py`:
> ```python
> from fastapi.middleware.cors import CORSMiddleware
>
> app.add_middleware(
>     CORSMiddleware,
>     allow_origins=["http://localhost:5173"],
>     allow_methods=["*"],
>     allow_headers=["*"],
> )
> ```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

Output is in the `dist/` folder. Preview the production build locally:

```bash
npm run preview
```

---

## Application Pages

| Route | Page | Description |
|---|---|---|
| `/` | Dashboard | EDA charts and data overview |
| `/predict` | Price Prediction | Form-based price estimator |
| `/chat` | AI Chatbot | Conversational price assistant |
| `/admin/retrain` | Model Management | Trigger retraining and view history |

---

## Page Guide

### Dashboard (`/`)

Displays four data visualisation cards, all fetched in parallel on load:

- **Price Distribution** — Bar chart showing how many listings fall into each price range (million VND/m²).
- **Feature Importance** — Horizontal bar chart ranking model features by their predictive weight.
- **Geographic Scatter** — Scatter plot of listings by latitude/longitude, coloured by price (green = cheap → red = expensive). Scatter data is cached in `localStorage` and only re-fetched when the backend reports a new `run_id`.
- **Median Price by District × Property Type** — Grouped bar chart. Use the type buttons at the top of the card to filter which property types are shown.

**If no model exists yet**, a warning banner is displayed prompting you to go to Model Management.

---

### Price Prediction (`/predict`)

Fill in the form on the left; the result card on the right updates after submission.

**Required fields:**

| Field | Notes |
|---|---|
| Property type | Apartment, House, Villa, Shophouse, or Land |
| District | 24 districts of Ho Chi Minh City |
| Area (m²) | Must be between 15 and 500 |
| Latitude | e.g. `10.73` |
| Longitude | e.g. `106.72` |

**Optional fields** (shown or hidden depending on property type):

| Field | Hidden when |
|---|---|
| Frontage width (m) | Property type = Apartment |
| Number of floors | Property type = Apartment or Land |
| Number of bedrooms | Property type = Land |

The result card shows:
- Price per m² (million VND/m²)
- Estimated total price
- Summary of the inputs used

If the model has not been trained yet, the result card shows a warning instead of a price.

---

### AI Chatbot (`/chat`)

A conversational interface for estimating prices through natural language.

**How to use:**

1. Type a description of the property in Vietnamese, e.g. `nhà riêng 80m2 quận 7`.
2. The bot will ask follow-up questions for any missing details.
3. Type `ok` (or `xong` / `đủ rồi`) when you are ready to get an estimate.
4. The bot returns the predicted price per m² and estimated total price, along with an explanation.

**Keyboard shortcuts:**

| Key | Action |
|---|---|
| `Enter` | Send message |
| `Shift + Enter` | New line |

**Quick reply buttons** appear at the bottom of the chat when the bot is waiting for a property type. Click them to send a reply instantly.

To start a fresh conversation, click **New Conversation** in the header. The session is stored in memory only and resets on page reload.

**Special commands:**

| Command | Effect |
|---|---|
| `ok` / `xong` / `đủ rồi` | Trigger prediction with current info |
| `xem lại` | Bot summarises collected info |
| `reset` | Clear session and start over |

---

### Model Management (`/admin/retrain`)

**Status card** — Shows the current model run ID, timestamp, status badge, and the number of new rows added in the last run.

**Status badge colours:**

| Colour | Meaning |
|---|---|
| 🟢 Green | Model is ready |
| 🟡 Yellow (pulsing) | Retrain in progress |
| 🔴 Red | No model yet |

**Trigger Retrain** — Click the button to start a background retrain job. The UI automatically polls `/retrain/status` every 5 seconds until the job completes, then refreshes all data.

> The backend will skip retraining if fewer than 100 new rows are available since the last run.

**Metrics Trend chart** — Line chart of RMSE, MAE, and R² across successful retrain runs.

**Retrain History table** — Paginated log of all retrain runs with status, row counts, duration, and RMSE.

---

## Project Structure

```
src/
├── api/
│   ├── client.ts          # Axios instance, 404 interceptor
│   └── endpoints.ts       # All API call functions + TypeScript types
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx    # Fixed left sidebar with nav + model status badge
│   │   └── AppLayout.tsx  # Sidebar + <Outlet> wrapper
│   ├── charts/
│   │   ├── PriceDistributionChart.tsx
│   │   ├── FeatureImportanceChart.tsx
│   │   ├── ScatterPlotChart.tsx
│   │   ├── DistrictHeatmap.tsx
│   │   └── MetricsTrendChart.tsx
│   ├── predict/
│   │   ├── PredictForm.tsx   # Form with conditional field visibility
│   │   └── PredictResult.tsx # Result card
│   ├── chat/
│   │   ├── ChatWindow.tsx    # Main chat container + session logic
│   │   ├── ChatMessage.tsx   # Individual message bubble
│   │   ├── PredictionCard.tsx
│   │   └── QuickReplies.tsx
│   ├── retrain/
│   │   ├── StatusCard.tsx
│   │   ├── HistoryTable.tsx  # Paginated table
│   │   └── RetrainButton.tsx
│   └── common/
│       ├── EmptyState.tsx       # 404 / no-model placeholder
│       ├── LoadingSkeleton.tsx
│       └── ModelStatusBadge.tsx
├── constants/
│   └── enums.ts           # Property types, districts, hidden-field rules
├── hooks/
│   ├── useRetrainStatus.ts  # Polls /retrain/status every 5s while running
│   └── useScatterCache.ts   # Fetches + caches scatter CSV in localStorage
└── pages/
    ├── Dashboard.tsx
    ├── PredictPage.tsx
    ├── ChatPage.tsx
    └── RetrainPage.tsx
```

---

## API Reference

The frontend communicates with a FastAPI backend at `http://localhost:8000`. Full API documentation is available in [API_DOCS.md](./API_DOCS.md) or at `http://localhost:8000/docs` (Swagger UI) when the backend is running.

**Endpoints used:**

| Method | Path | Used by |
|---|---|---|
| `POST` | `/predict` | Predict page |
| `GET` | `/retrain/status` | Sidebar badge, Retrain page, polling |
| `POST` | `/retrain/trigger` | Retrain page |
| `GET` | `/retrain/history` | Retrain page |
| `GET` | `/retrain/metrics/trend` | Retrain page |
| `GET` | `/eda/price-distribution` | Dashboard |
| `GET` | `/eda/district-property-type` | Dashboard |
| `GET` | `/eda/scatter/version` | Dashboard (cache check) |
| `GET` | `/eda/scatter/file` | Dashboard (CSV download) |
| `GET` | `/feature-importance` | Dashboard |
| `POST` | `/chat` | Chat page |

---

## Error Handling

| HTTP Status | UI Behaviour |
|---|---|
| `404` | Empty state card with link to Model Management |
| `409` | Retrain button shows "already running" message |
| `422` | Form validation highlights the offending fields |
| `500` | Generic error message shown in the relevant card |
