import type { Metadata } from "next";
import { MonitorWorkspace } from "@/components/monitor-workspace";

export const metadata: Metadata = {
  title: "Live Monitor",
  description:
    "Record daily water usage readings, manage location targets, and inspect daily campus totals.",
};

export default function MonitorPage() {
  return (
    <div className="inner-page">
      <div className="page-intro">
        <p className="eyebrow">Mizu · Live Java backend workspace</p>
        <h1>
          Daily usage,
          <br />
          <em>clearly monitored.</em>
        </h1>
        <p>
          Register campus locations, record daily litres used, and review
          target exceedance powered by the AquaSense Spring Boot API.
        </p>
      </div>
      <MonitorWorkspace />
    </div>
  );
}
