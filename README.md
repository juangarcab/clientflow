# ClientFlow — Lead Management App

A clean, responsive Angular application for managing sales leads. Built with standalone components, a feature-based architecture, and zero external UI libraries.

## Stack

| Layer | Technology |
|---|---|
| Framework | Angular 18 (standalone components) |
| Language | TypeScript (strict mode) |
| Styling | SCSS + CSS custom properties |
| Typography | Inter (Google Fonts) |
| State | RxJS BehaviorSubject (in-memory) |
| Build | Angular CLI / Vite |

## Folder Structure

```
src/app/
├── app.component.ts          # Minimal shell → renders MainLayout
├── app.config.ts             # Application providers
├── app.routes.ts             # Route definitions
├── core/
│   └── layout/
│       ├── header/           # Navigation header
│       └── main-layout/      # Shell layout with router-outlet
└── features/
    ├── dashboard/
    │   └── pages/            # KPI dashboard page
    └── leads/
        ├── components/       # LeadSearchBar, LeadStatusBadge
        ├── data/             # LeadService (BehaviorSubject CRUD)
        ├── models/           # Lead interface, LeadStatus enum
        └── pages/            # List, Detail, Form pages
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install Dependencies

```bash
npm install
```

### Run in Development

```bash
ng serve
```

The app will be available at [http://localhost:4200](http://localhost:4200).

### Production Build

```bash
ng build
```

Output is written to `dist/clientflow/`.

## Features

- **Dashboard** — KPI cards showing total leads and count per status (New, Contacted, Qualified, Won, Lost)
- **Leads List** — Searchable and filterable table (desktop) / card layout (mobile)
- **Lead Detail** — Full contact information, status badge, notes, and timestamps
- **Create Lead** — Reactive form with validation (required fields, email format)
- **Edit Lead** — Pre-filled reactive form with save and cancel
- **Not-Found States** — Friendly empty states for invalid lead IDs
- **Responsive Design** — Desktop, tablet, and mobile breakpoints
- **Modern Typography** — Inter font via Google Fonts

## Routes

| Path | Description |
|---|---|
| `/dashboard` | KPI dashboard |
| `/leads` | Leads list with search and filter |
| `/leads/new` | Create a new lead |
| `/leads/:id` | Lead detail page |
| `/leads/:id/edit` | Edit an existing lead |
| `**` | Fallback redirect to dashboard |

## Known Limitations

- **In-memory data only** — All data lives in a `BehaviorSubject` and resets on page reload. No backend or persistence layer.
- **No delete functionality** — Leads can be created and edited but not deleted.
- **No authentication** — The app has no user accounts or access control.
- **No automated tests** — Only a basic smoke test for `AppComponent` exists. Component and integration tests are not implemented.
- **No pagination** — The leads list loads all records at once.

## Possible Improvements

- Connect to a REST API or Firebase for persistent data storage
- Add lead deletion with confirmation dialog
- Implement pagination or virtual scrolling for large datasets
- Add toast notifications for create/update/delete feedback
- Add route transition animations
- Implement unit and e2e tests (Jasmine + Cypress or Playwright)
- Add authentication and role-based access
- Add dark mode theme support
