# AquaSense — Daily Water Usage Monitor

Problem statement **19**, Sustainable Development and Green Campus. A Java backend for recording hostel water consumption and flagging usage above configurable location targets.

## Run

Requires JDK 17+; a Maven launcher is included. The first build needs internet to download Maven and Spring dependencies. On Linux, the launcher requires curl, tar, and sha512sum if Maven is not installed.

```bash
cd backend
./mvnw test
./mvnw spring-boot:run
```

Server: `http://localhost:8080`. Health: `GET /api/health`. H2 is persisted under `data/` and survives restart. Run commands from this folder so the relative database path stays consistent. Defaults bind to the local computer; this is a local hackathon app without authentication.

To build a runnable jar:

```bash
./mvnw package
java -jar target/aquasense-0.0.1-SNAPSHOT.jar
```

Independent Java core checks (no Maven or downloaded dependencies):

```bash
./scripts/test-core.sh
```

## Rules and scope

The supplied hackathon guidelines prioritize meaningful classes, encapsulation, constructors, Java fundamentals, working logic, validation, and a short explanation. Java holds all calculations and persistence. Spring Boot and H2 are requested additions; the rules say advanced frameworks and databases are not required. A frontend should remain minor. No React frontend or slide deck is included in this backend task.

| Required feature | Implementation |
| --- | --- |
| WaterReading with date, litres, location | Encapsulated immutable Java class with constructor validation |
| Different locations | Location registration and location-filtered readings |
| Daily total and average | Java UsageAnalytics calculations |
| Configurable target and warning | Per-location target and assessment on every reading |
| Historical analytics | Inclusive daily series and location summaries |
| Normal and invalid input tests | CoreChecks and ApiIntegrationTest |

## Assumptions and calculations

- Each reading is a **daily consumption total in litres**, not a cumulative meter reading. One reading per date and location; use PUT to correct it. A database unique constraint prevents concurrent duplicates.
- Zero litres is valid; negatives, more than two nonzero decimal places, and amounts above 9,999,999,999.99 are rejected. Targets must be positive.
- Reading dates cannot be future dates using Asia/Kolkata. Historical queries can include future dates and show no recorded usage there.
- Daily total sums recorded locations. Daily average is total divided by **reporting locations**, not all registered locations. The response names the denominator explicitly.
- Location average is total divided by **recorded days**. Missing data is not a measured zero. Daily history contains zero totals for dates with no readings, with `reportingLocations: 0` to distinguish missing data.
- A reading is excessive only when usage is strictly greater than its location target. Excess litres = max(usage − target, 0). This is target exceedance, not proof of a leak or measured wastage.
- Percent of target = usage / target × 100. Usage arithmetic uses BigDecimal; averages and percentages round HALF_UP to two decimal places.
- Target changes apply to all displayed historical assessments. Targets are current settings, not a versioned historical policy.
- Location names are trimmed, repeated spaces collapsed, and checked case-insensitively for uniqueness.
- History and list queries require `from` and `to`; inclusive ranges are capped at 366 days. Results are ordered by date then reading ID.
- Empty database on first run: add locations and readings explicitly; no demo data is silently inserted.

## REST contract

All paths start with `/api`. JSON request and response bodies; date format `YYYY-MM-DD`.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Server health |
| GET | /locations | Registered locations and targets |
| POST | /locations | Create: `{ "name": "Hostel A", "targetLitres": 4000 }` |
| PUT | /locations/{id}/target | Set target: `{ "targetLitres": 3500 }` |
| POST | /readings | Create: `{ "date": "2026-12-01", "locationId": 1, "usageLitres": 4200 }` |
| PUT | /readings/{id} | Replace reading using the same fields |
| DELETE | /readings/{id} | Delete an incorrect entry |
| GET | /readings?from=2026-12-01&to=2026-12-07 | List; optional `locationId` |
| GET | /analytics/daily?date=2026-12-01 | Daily total, average, reporting count |
| GET | /analytics/history?from=2026-12-01&to=2026-12-07 | Daily chart data, including empty days |
| GET | /analytics/locations?from=2026-12-01&to=2026-12-07 | Totals, averages, recorded days, excess days |

Creation returns 201, deletion 204, reads/updates 200. Errors return `{ "status": 400, "message": "..." }`: 400 invalid input, 404 unknown ID, 409 duplicate name or daily reading.

A reading response includes `id`, `date`, `locationId`, `location`, `usageLitres`, `targetLitres`, and `assessment` with `excess`, `excessLitres`, `percentOfTarget`, and `warning`.

## Demo

After starting the server, use the following commands once against an empty database. The location ID is returned by the first call; replace `1` if it differs.

```bash
curl -s http://localhost:8080/api/locations -H 'Content-Type: application/json' \
  -d '{"name":"Hostel A","targetLitres":4000}'
curl -s http://localhost:8080/api/readings -H 'Content-Type: application/json' \
  -d '{"date":"2026-12-01","locationId":1,"usageLitres":4200}'
curl -s 'http://localhost:8080/api/analytics/daily?date=2026-12-01'
curl -s 'http://localhost:8080/api/readings?from=2026-12-01&to=2026-12-01'
```

Expected: total 4200 L; average 4200 L across one reporting location; warning with excess 200 L and 105% of target. Repeat the reading POST to demonstrate duplicate rejection. Change the target to 4500 to demonstrate configurable warnings. Add another location and reading to show daily aggregation.

## React integration

CORS permits `http://localhost:5173` and `http://127.0.0.1:5173`. Override with comma-separated `FRONTEND_ORIGINS` when needed.

```js
const response = await fetch('http://localhost:8080/api/analytics/daily?date=2026-12-01');
const data = await response.json();
if (!response.ok) throw new Error(data.message);
// Display data.totalLitres and data.averageLitresPerReportingLocation.
```

Keep calculation logic in Java. React can plot `/analytics/history` and render warning fields from `/readings`.

## OOP explanation for judges

`WaterReading` encapsulates private fields with public getters and validates construction. `Rules` centralizes basic input rules. `UsageAnalytics` performs arithmetic without any framework dependency. `WaterRepository` encapsulates SQL and maps stored rows to Java objects. `WaterService` composes the repository and analytics objects to implement use cases; `WaterController` translates HTTP requests to method calls. `WebConfig` implements the framework interface `WebMvcConfigurer` and overrides its CORS hook. Inheritance is not forced into the business model.

Tests exercise arithmetic, empty data, equality boundaries, amount limits, dates, duplicates, updates, target changes, JSON errors, and missing records. `ApiIntegrationTest` uses a real random-port HTTP server with an isolated in-memory H2 database; the independent core test uses plain javac.

Optional settings: `PORT`, `DB_URL`, `DB_PASSWORD`, `FRONTEND_ORIGINS`. Stop with Ctrl+C; don't delete `data/` unless you intend to clear local records.

## Verification in this workspace

The independent Java core suite passed all 26 checks on 2026-12-03. Shell launcher syntax was checked. The Maven test command was attempted but stopped before dependency resolution because this environment could not resolve `repo.maven.apache.org`; Maven is not preinstalled. The Spring server, JDBC persistence, CORS, and HTTP integration suite have therefore not yet been executed here. Run `./mvnw test` with internet access before the demo.
