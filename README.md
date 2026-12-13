# Logística Rodríguez

Premium logistics management platform built with React + Vite. Demo frontend for Logística Rodríguez, a Manzanillo-based Mexican transportation and logistics company.

## Stack

- React 19 + Vite
- Tailwind CSS 3 with custom corporate palette
- React Router DOM
- Framer Motion
- Lucide React
- react-i18next (Spanish / English)

## Getting started

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Demo access

Login page offers one-click demo access. Or use:

- Admin: `admin@logisticarodriguez.mx` / `admin123`
- Client: `cliente@empresa.com` / `cliente123`

Public tracking supports `LR-2026-8841`, `LR-2026-7730`, and `LR-2026-5521`.

> Authentication, tracking, client CRUD, payment actions, and operational data are simulated in the browser. Connect a production API, secure authentication provider, persistence layer, and real payment provider before handling real customers or payments.

## Folder structure

```text
src/
├── components/
│   ├── ui/                 # Button, Card, Input, Table, Badge
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── TrackingSearch.jsx
│   ├── TrackingTimeline.jsx
│   └── ProtectedRoute.jsx
├── context/AuthContext.jsx # Demo auth + role state
├── data/mockData.js        # Mock API data
├── i18n/                   # ES/EN dictionaries + setup
├── layouts/                # Public and dashboard shell
├── pages/
│   ├── public/             # Home, Services, About, Contact, Login, Tracking
│   └── dashboard/          # Admin + Client area
├── utils/
├── App.jsx                 # Route tree
└── main.jsx
```
