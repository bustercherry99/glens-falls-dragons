import type { Metadata } from "next";
import { ScheduleClient } from "./schedule-client";

export const metadata: Metadata = {
  title: "Schedule",
  description: "Full 2026 PGCBL schedule. Home and away. List view, calendar view, printable."
};

// Server-component shell. All interactivity (view toggle, print) lives in ScheduleClient.
export default function SchedulePage() {
  return <ScheduleClient />;
}
