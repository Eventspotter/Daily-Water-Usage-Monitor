export const brand = {
  name: "Mizu",
  kanji: "水",
  tagline: "Every drop, clearly accounted for.",
  description:
    "Daily water usage monitoring for hostels and green campuses. Record readings, compare locations, and spot excess early.",
  monitorPath: "/monitor",
  monitorLabel: "Open monitor",
  location: "Green Campus · Problem Statement 19",
};

export const nav = [
  { label: "Overview", href: "/#place" },
  { label: "Workflow", href: "/#ritual" },
  { label: "Locations", href: "/#visits" },
];

export const workflowTabs = [
  {
    title: "Record",
    sub: "One reading per location each day.",
    text: "Enter the date, location, and daily litres consumed. The Java core validates non-negative amounts up to two decimal places and blocks future dates or duplicate entries.",
    note: "DAILY CONSUMPTION ENTRY",
    filterClass: "ritual-0",
    statLabel: "Validation",
    statValue: "1 reading / day",
  },
  {
    title: "Compare",
    sub: "Totals and averages without guesswork.",
    text: "Daily averages divide by reporting locations rather than all registered buildings, so unrecorded days never masquerade as zero usage.",
    note: "REPORTING ANALYTICS",
    filterClass: "ritual-1",
    statLabel: "Campus Total",
    statValue: "8,420 L",
  },
  {
    title: "Alert",
    sub: "Spot excess the moment it happens.",
    text: "Each location carries its own configurable litre target. Any reading strictly above target calculates exact excess litres and percent of target.",
    note: "THRESHOLD ASSESSMENT",
    filterClass: "ritual-2",
    statLabel: "Target Check",
    statValue: "+720 L excess",
  },
];

export const locationPreviews = [
  {
    id: "hostel-a",
    name: "Hostel A",
    category: "Residential wing",
    usageLitres: 3680,
    targetLitres: 4000,
    percent: 92,
    excessLitres: 0,
    status: "Within target",
    summary:
      "Steady evening draw across residential floors, staying 320 L below its configured daily ceiling.",
    metaPrimary: "Target: 4,000 L",
    metaSecondary: "92.00% of target",
  },
  {
    id: "hostel-b",
    name: "Hostel B",
    category: "Residential wing",
    usageLitres: 2720,
    targetLitres: 2000,
    percent: 136,
    excessLitres: 720,
    status: "Excess alert",
    summary:
      "Exceeded its 2,000 L daily target by 720 L, flagging maintenance teams to inspect fixtures and supply lines.",
    metaPrimary: "Target: 2,000 L",
    metaSecondary: "136.00% of target",
  },
  {
    id: "canteen",
    name: "Canteen",
    category: "Kitchen & dining",
    usageLitres: 1360,
    targetLitres: 2000,
    percent: 68,
    excessLitres: 0,
    status: "Within target",
    summary:
      "Balanced kitchen wash-down and meal prep volume with 640 L of daily headroom remaining.",
    metaPrimary: "Target: 2,000 L",
    metaSecondary: "68.00% of target",
  },
  {
    id: "academic-block",
    name: "Academic Block",
    category: "Lecture & labs",
    usageLitres: 660,
    targetLitres: 2000,
    percent: 33,
    excessLitres: 0,
    status: "Within target",
    summary:
      "Light weekday demand across labs and restrooms, keeping overall campus averages well balanced.",
    metaPrimary: "Target: 2,000 L",
    metaSecondary: "33.00% of target",
  },
];

export const faq = [
  {
    id: "daily-total",
    q: "Is each reading a cumulative meter value or a daily total?",
    a: "Each entry records a daily consumption total in litres for one location on a specific date. A database unique constraint allows one reading per date and location, which can be updated anytime via PUT.",
  },
  {
    id: "averages",
    q: "How are daily and location averages calculated?",
    a: "Daily averages divide total usage by the number of reporting locations for that day, never by all registered locations. Location averages divide by recorded days so missing entries are never treated as zero.",
  },
  {
    id: "targets",
    q: "What happens when a location target is updated?",
    a: "Targets act as current location settings. Adjusting a building's daily litre threshold immediately updates excess status, excess litres, and percent-of-target calculations across displayed records.",
  },
  {
    id: "backend",
    q: "Where do calculations and persistence run?",
    a: "The Java Spring Boot backend handles all BigDecimal arithmetic, domain validation, and H2 database persistence. The live monitor page connects directly to the /api endpoints when the backend is running.",
  },
];
