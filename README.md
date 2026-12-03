# Mizu (水)

> *Every drop, clearly accounted for.*

<p align="left">
  <a href="https://openjdk.org"><img src="https://img.shields.io/badge/Java-17-ED8B00?style=flat&logo=openjdk&logoColor=white" alt="Java 17" /></a>
  <a href="https://spring.io/projects/spring-boot"><img src="https://img.shields.io/badge/Spring_Boot-4.0.10-6DB33F?style=flat&logo=springboot&logoColor=white" alt="Spring Boot 4.0.10" /></a>
  <a href="https://www.h2database.com"><img src="https://img.shields.io/badge/H2_Database-Embedded-004088?style=flat&logo=databricks&logoColor=white" alt="H2 Database" /></a>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js 16.4.6" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react&logoColor=black" alt="React 19.3.1" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript 5.9" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3" /></a>
  <a href="https://github.com/Eventspotter/Daily-Water-Usage-Monitor"><img src="https://img.shields.io/badge/Core_Checks-26%20Passed-brightgreen?style=flat&logo=java&logoColor=white" alt="26 Core Checks Passed" /></a>
  <a href="https://github.com/Eventspotter/Daily-Water-Usage-Monitor"><img src="https://img.shields.io/badge/Integration_Tests-4%20Passed-brightgreen?style=flat&logo=junit5&logoColor=white" alt="4 Integration Tests Passed" /></a>
</p>

**Mizu (水)** is a daily water usage monitoring platform built for hostels and sustainable green campuses (Problem Statement **19**). It records daily consumption per building, enforces configurable litre targets, and flags excess usage before quiet leaks become campus waste.

---

## 🔍 The Problem

Hostels, canteens, and academic blocks often track water consumption through disconnected manual logs or cumulative meter estimates, making it difficult to spot abnormal spikes early.

| S.No | Challenge | Impact |
|---|---|---|
| 1 | **Silent Overconsumption** | Leaks and excessive draw go unnoticed until monthly bills arrive |
| 2 | **Distorted Averages** | Unrecorded days treated as zero skew campus-wide averages downward |
| 3 | **Floating-Point Drift** | Imprecise decimal math causes rounding inconsistencies in usage reports |
| 4 | **Duplicate & Future Entries** | Manual logs allow conflicting daily entries or invalid dates |
| 5 | **Static Thresholds** | Facilities teams lack per-building targets that adapt to seasonal demand |

---

## 💡 The Solution

Mizu pairs a **pure Java 17 OOP core** and **Spring Boot REST API** with a **Next.js 16 + React 19** interface. All `BigDecimal` calculations, domain invariants, and H2 persistence live in Java, while the frontend provides an editorial overview and a live monitoring workspace.

### Core Workflow

1. **Location Registration** — Register campus buildings (e.g., `Hostel A`, `Canteen`) with configurable daily litre targets.
2. **Daily Reading Entry** — Log one daily consumption total in litres per location and date, validated by `Rules`.
3. **Target Assessment** — `UsageAnalytics` computes `excessLitres`, `percentOfTarget`, and excess warnings using `BigDecimal` (`HALF_UP` to 2 decimal places).
4. **Honest Aggregation** — Daily averages divide strictly by **reporting locations**, keeping missing days distinct from measured zero usage.

---

## ✨ Key Differentiators

- **Pure Java OOP Core** — `WaterReading`, `Rules`, and `UsageAnalytics` have zero framework or database dependencies.
- **Exact `BigDecimal` Arithmetic** — Rejects negative values, excess decimal precision, and amounts above `9,999,999,999.99`.
- **Honest Denominators** — Daily averages divide by reporting locations; location averages divide by recorded days.
- **Strict Uniqueness** — Database constraints enforce one reading per location per date and case-insensitive location names.
- **Live Next.js Workspace** — `/monitor` proxies directly to the Spring Boot API for real-time CRUD, target updates, and excess alerts.

---

## 🚀 Implemented Features

### 1. Editorial Landing Experience (`/`)
- Full-bleed ocean hero, continuous marquee strip, interactive workflow explorer (`Record`, `Compare`, `Alert`), and building-level location selector.
- Scroll-driven animations, `clip-path` image reveals, 3D pointer tilt cards, breathing water-rhythm orbit, and FAQ accordion.

### 2. Live Water Monitor (`/monitor`)
- Register new campus locations with custom daily litre targets.
- Record daily water readings, inspect real-time excess alerts, and remove incorrect entries.
- Update building targets dynamically and immediately recalculate compliance percentages.

### 3. Java REST API & Analytics Engine (`/api/*`)
- Daily campus totals and averages (`GET /api/analytics/daily`).
- 366-day historical daily series including unrecorded days (`GET /api/analytics/history`).
- Per-location summaries with total, average per recorded day, and excess day counts (`GET /api/analytics/locations`).

---

## ⚙️ Tech Stack

| Layer | Stack | Details |
|---|---|---|
| **Backend Core** | [![Java](https://img.shields.io/badge/Java-17-ED8B00?style=flat&logo=openjdk&logoColor=white)](https://openjdk.org) [![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0.10-6DB33F?style=flat&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot) | Layered OOP architecture (`core`, `data`, `api`) with `BigDecimal` math |
| **Database** | [![H2](https://img.shields.io/badge/H2-Embedded_SQL-004088?style=flat)](https://www.h2database.com) [![Spring JDBC](https://img.shields.io/badge/Spring_JDBC-JdbcTemplate-6DB33F?style=flat)](https://spring.io) | File-persisted H2 database (`./data/mizu`) with unique constraints |
| **Frontend** | [![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org) [![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org) | App Router, Turbopack, and `/api/*` proxy rewrites to `:8080` |
| **Styling & UI** | [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com) [![Base UI](https://img.shields.io/badge/Base_UI-1.9-111111?style=flat)](https://base-ui.com) | Custom CSS design tokens, `DM Sans` + `Instrument Serif`, Base UI primitives |
| **Testing** | [![JUnit 5](https://img.shields.io/badge/JUnit_5-Integration-25A162?style=flat&logo=junit5&logoColor=white)](https://junit.org) | 26 standalone `CoreChecks` + 4 Spring Boot `ApiIntegrationTest` / `UsageAnalyticsTest` suites |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│              Frontend (Next.js 16 + React 19)               │
│     Landing Page (/)        │     Live Monitor (/monitor)   │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP / JSON (/api/* rewrite)
┌──────────────────────────────▼──────────────────────────────┐
│           Spring Boot REST Layer (com.mizu.api)             │
│   WaterController  │  WaterService  │  WebConfig │ ApiErrors│
└───────┬──────────────────────┬──────────────────────────────┘
        │                      │
┌───────▼──────────────┐┌──────▼──────────────┐
│ Pure Java Core       ││ Data Access         │
│ (com.mizu.core)      ││ (com.mizu.data)     │
│ - WaterReading       ││ - WaterRepository   │
│ - Rules              ││ - JdbcTemplate      │
│ - UsageAnalytics     ││                     │
└──────────────────────┘└──────┬──────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                 Embedded H2 Database                        │
│              locations  │  water_readings                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔌 API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Server health check (`{"application":"Mizu","status":"UP"}`) |
| `GET` | `/api/locations` | List registered locations and their daily targets |
| `POST` | `/api/locations` | Register a location (`{"name":"Hostel A","targetLitres":4000}`) |
| `PUT` | `/api/locations/{id}/target` | Update a location's daily target |
| `GET` | `/api/readings?from=...&to=...` | List readings in date range (optional `locationId`) |
| `POST` | `/api/readings` | Record daily usage (`{"date":"2026-12-03","locationId":1,"usageLitres":4200}`) |
| `PUT` | `/api/readings/{id}` | Replace an existing reading |
| `DELETE` | `/api/readings/{id}` | Delete an incorrect reading |
| `GET` | `/api/analytics/daily?date=...` | Daily total, reporting-location average, and reporting count |
| `GET` | `/api/analytics/history?from=...&to=...` | Daily time series including empty days |
| `GET` | `/api/analytics/locations?from=...&to=...` | Per-location totals, averages, recorded days, and excess days |

---

## 💻 Local Development

### Prerequisites
- JDK 17+
- Node.js 20.9+ and npm

### 1. Backend Setup
From the repository root:

```bash
cd backend
./mvnw spring-boot:run
```

The API runs on `http://127.0.0.1:8080` with H2 persistence under `backend/data/mizu`.

### 2. Frontend Setup
In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Next.js proxies `/api/*` requests directly to `http://127.0.0.1:8080`.

### 3. Running Automated Tests

```bash
# Standalone Java core checks (no Maven required)
./backend/scripts/test-core.sh

# Full Spring Boot + H2 integration tests
cd backend && ./mvnw test

# Frontend typecheck and production build
cd frontend && npm run typecheck && npm run build
```

---

## 👥 Team

**Team Name:** `localhost:5173`

| Member |
|---|
| Kamegaonkar Kruthik |
| Ashwik Saxena |
| G N Sreekar |
| Maddi Abhinav |

---

## License

*Not yet decided*
