"use client";

import { useCallback, useEffect, useState } from "react";
import { KanjiMark } from "@/components/kanji-mark";
import { Button } from "@/components/ui/button";

type LocationItem = {
  id: number;
  name: string;
  targetLitres: number;
};

type Assessment = {
  excess: boolean;
  excessLitres: number;
  percentOfTarget: number;
  warning: string;
};

type ReadingItem = {
  id: number;
  date: string;
  locationId: number;
  location: string;
  usageLitres: number;
  targetLitres: number;
  assessment: Assessment;
};

type DailySummary = {
  date: string;
  totalLitres: number;
  averageLitresPerReportingLocation: number;
  reportingLocations: number;
};

function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function MonitorWorkspace() {
  const [date, setDate] = useState(todayIso);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [readings, setReadings] = useState<ReadingItem[]>([]);
  const [daily, setDaily] = useState<DailySummary | null>(null);
  const [backendOnline, setBackendOnline] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [newLocationName, setNewLocationName] = useState("");
  const [newLocationTarget, setNewLocationTarget] = useState("4000");
  const [selectedLocationId, setSelectedLocationId] = useState<string>("");
  const [usageLitres, setUsageLitres] = useState("");
  const [targetUpdateLitres, setTargetUpdateLitres] = useState("");
  const [busy, setBusy] = useState(false);

  const loadData = useCallback(async (activeDate: string) => {
    try {
      const [locRes, readRes, dailyRes] = await Promise.all([
        fetch("/api/locations"),
        fetch(`/api/readings?from=${activeDate}&to=${activeDate}`),
        fetch(`/api/analytics/daily?date=${activeDate}`),
      ]);

      if (!locRes.ok || !readRes.ok || !dailyRes.ok) {
        throw new Error("Backend returned an error response.");
      }

      const locs: LocationItem[] = await locRes.json();
      const reads: ReadingItem[] = await readRes.json();
      const day: DailySummary = await dailyRes.json();

      setLocations(locs);
      setReadings(reads);
      setDaily(day);
      setBackendOnline(true);
      setSelectedLocationId((prev) =>
        prev && locs.some((l) => String(l.id) === prev)
          ? prev
          : locs[0]
            ? String(locs[0].id)
            : "",
      );
    } catch {
      setBackendOnline(false);
    }
  }, []);

  useEffect(() => {
    loadData(date);
  }, [date, loadData]);

  async function handleAddLocation(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setBusy(true);
    try {
      const res = await fetch("/api/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newLocationName,
          targetLitres: Number(newLocationTarget),
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Could not add location.");
      setNewLocationName("");
      setSelectedLocationId(String(body.id));
      setMessage(`Registered ${body.name} with target ${body.targetLitres} L.`);
      await loadData(date);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleRecordReading(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setBusy(true);
    try {
      const res = await fetch("/api/readings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          locationId: Number(selectedLocationId),
          usageLitres: Number(usageLitres),
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Could not save reading.");
      setUsageLitres("");
      setMessage(
        body.assessment?.excess
          ? `Recorded ${body.usageLitres} L for ${body.location} (${body.assessment.warning}).`
          : `Recorded ${body.usageLitres} L for ${body.location} — within target.`,
      );
      await loadData(date);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdateTarget(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedLocationId) return;
    setError(null);
    setMessage(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/locations/${selectedLocationId}/target`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetLitres: Number(targetUpdateLitres) }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Could not update target.");
      setTargetUpdateLitres("");
      setMessage(`Updated ${body.name} target to ${body.targetLitres} L.`);
      await loadData(date);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteReading(id: number) {
    setError(null);
    setMessage(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/readings/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete reading.");
      setMessage("Reading deleted.");
      await loadData(date);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="planner">
      <div className="monitor-panel">
        {!backendOnline && (
          <div className="status-banner error" role="status">
            Java backend is not reachable at <code>http://127.0.0.1:8080</code>.
            Start it with <code>cd backend &amp;&amp; ./mvnw spring-boot:run</code>{" "}
            and refresh.
          </div>
        )}
        {error && (
          <div className="status-banner error" role="alert">
            {error}
          </div>
        )}
        {message && (
          <div className="status-banner" role="status">
            {message}
          </div>
        )}

        <section className="monitor-card">
          <h2>1. Add a campus location</h2>
          <form onSubmit={handleAddLocation} className="field-grid">
            <div className="field">
              <label htmlFor="loc-name">Location name</label>
              <input
                id="loc-name"
                type="text"
                placeholder="Hostel A"
                value={newLocationName}
                onChange={(e) => setNewLocationName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="loc-target">Daily target (L)</label>
              <input
                id="loc-target"
                type="number"
                min="0.01"
                step="0.01"
                value={newLocationTarget}
                onChange={(e) => setNewLocationTarget(e.target.value)}
                required
              />
            </div>
            <div>
              <Button type="submit" disabled={busy || !backendOnline}>
                Add location <span aria-hidden="true">↗︎</span>
              </Button>
            </div>
          </form>
        </section>

        <section className="monitor-card">
          <h2>2. Record daily usage</h2>
          <form onSubmit={handleRecordReading} className="field-grid">
            <div className="field">
              <label htmlFor="reading-date">Date</label>
              <input
                id="reading-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="reading-location">Location</label>
              <select
                id="reading-location"
                value={selectedLocationId}
                onChange={(e) => setSelectedLocationId(e.target.value)}
                required
              >
                {locations.length === 0 && (
                  <option value="">Register a location first</option>
                )}
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name} (target {loc.targetLitres} L)
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="reading-litres">Usage (litres)</label>
              <input
                id="reading-litres"
                type="number"
                min="0"
                step="0.01"
                placeholder="4200"
                value={usageLitres}
                onChange={(e) => setUsageLitres(e.target.value)}
                required
              />
            </div>
            <div style={{ display: "flex", alignItems: "end" }}>
              <Button
                type="submit"
                disabled={busy || !backendOnline || locations.length === 0}
              >
                Save reading <span aria-hidden="true">↗︎</span>
              </Button>
            </div>
          </form>
        </section>

        <section className="monitor-card">
          <h2>3. Adjust location target</h2>
          <form onSubmit={handleUpdateTarget} className="field-grid">
            <div className="field">
              <label htmlFor="target-loc">Selected location</label>
              <select
                id="target-loc"
                value={selectedLocationId}
                onChange={(e) => setSelectedLocationId(e.target.value)}
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="new-target">New target (L)</label>
              <input
                id="new-target"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="3500"
                value={targetUpdateLitres}
                onChange={(e) => setTargetUpdateLitres(e.target.value)}
                required
              />
            </div>
            <div>
              <Button
                type="submit"
                variant="outline"
                disabled={busy || !backendOnline || !selectedLocationId}
              >
                Update target <span aria-hidden="true">↗︎</span>
              </Button>
            </div>
          </form>
        </section>
      </div>

      <aside className="booking-summary" aria-live="polite">
        <p className="eyebrow">Daily campus summary</p>
        <div className="summary-brand">
          <KanjiMark className="wordmark-kanji" />
          <span>Mizu</span>
        </div>
        <h3>{date}</h3>
        <dl>
          <div>
            <dt>Total usage</dt>
            <dd>
              {daily ? Number(daily.totalLitres).toLocaleString() : "0"} L
            </dd>
          </div>
          <div>
            <dt>Avg / reporting</dt>
            <dd>
              {daily
                ? Number(
                    daily.averageLitresPerReportingLocation,
                  ).toLocaleString()
                : "0"}{" "}
              L
            </dd>
          </div>
        </dl>

        {readings.length === 0 ? (
          <p className="micro">
            No readings recorded for {date} yet. Add a location and log today’s
            consumption on the left.
          </p>
        ) : (
          <ul className="reading-rows">
            {readings.map((r) => {
              const pct = Math.min(100, Number(r.assessment.percentOfTarget));
              return (
                <li className="reading-row" key={r.id}>
                  <div className="reading-row-top">
                    <strong>
                      {r.location}{" "}
                      {r.assessment.excess && (
                        <span className="reading-alert-pill">
                          +{r.assessment.excessLitres} L excess
                        </span>
                      )}
                    </strong>
                    <span>
                      {Number(r.usageLitres).toLocaleString()} /{" "}
                      {Number(r.targetLitres).toLocaleString()} L
                    </span>
                  </div>
                  <div
                    className={`meter ${r.assessment.excess ? "excess" : ""}`}
                    aria-hidden="true"
                  >
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "6px",
                    }}
                  >
                    <span className="micro">
                      {r.assessment.percentOfTarget}% of target
                    </span>
                    <button
                      type="button"
                      className="micro"
                      style={{
                        background: "none",
                        border: 0,
                        textDecoration: "underline",
                      }}
                      onClick={() => handleDeleteReading(r.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </aside>
    </div>
  );
}
