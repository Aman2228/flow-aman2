// lib/data.js
import { WEEK_ORDER } from "./time";

export const STORAGE_KEY = "flow_aman_state_v1";

export const BLOCK_TYPES = [
  { id: "session", label: "Study session (counts toward targets)" },
  { id: "buffer", label: "Buffer / flex time" },
  { id: "break", label: "Intentional rest / break" },
  { id: "meal", label: "Meal" },
  { id: "fixed", label: "Fixed commitment / other" },
];

export const EVENT_KINDS = BLOCK_TYPES;

export const ENERGY_LEVELS = [
  { id: "peak", label: "Peak focus" },
  { id: "steady", label: "Steady" },
  { id: "low", label: "Low energy" },
];

export const PRIORITIES = [
  { id: "important", label: "Important" },
  { id: "moderate", label: "Moderate" },
  { id: "regular", label: "Regular" },
];

export const DEFAULT_LOG_TAGS = [
  "Sleep",
  "Commute",
  "Phone / scrolling",
  "Exercise",
  "Family / social",
  "Chores",
  "Reading",
  "Entertainment",
  "Health",
  "Errand",
];

export const DISRUPTION_REASONS = [
  "Class / lab overran",
  "Unplanned outing or guests",
  "Tired or unwell",
  "Power or internet cut",
  "TA duty ran long",
  "Lost focus",
  "Poor planning",
  "Other",
];

export const DEFAULT_SETTINGS = {
  name: "Aman",
  examName: "MTP-2 Report Submission",
  examDate: "2027-04-29",
  timeFormat: "12h",

  dayStart: "08:00",
  dayEnd: "22:30",

  sessionMins: 40,
  minSessionMins: 25,
  shortBreak: 5,
  longBreak: 15,
  longEvery: 3,

  // Buffer & energy windows
  bufferMins: 30,
  peakStart: "09:00",
  peakEnd: "13:00",
  lowStart: "18:00",
  lowEnd: "23:00",
  autoSortEnergy: true,
};

export const DEFAULT_CATEGORIES = [
  {
    id: "mtp2",
    label: "MTP-2",
    color: "#4fd8c4",
    target: 17,
    energy: "peak",
    hint: "Thesis/project work: literature, experiments, coding, writing. Log real progress, not just reading.",
  },
  {
    id: "elective",
    label: "3-Credit Elective (TBD)",
    color: "#5FA8D3",
    target: 4,
    energy: "peak",
    activeFrom: "2027-01-04",
    hint: "Assignments, problem sets, and lecture review (rename once finalized by Jan 12).",
  },
  {
    id: "fluid",
    label: "Fluid Concepts",
    color: "#B98BC9",
    target: 4,
    energy: "steady",
    hint: "POTF, Fluid Mechanics, Gas Dynamics, Aerodynamics.",
  },
  {
    id: "ml",
    label: "Machine Learning",
    color: "#7FBF9E",
    target: 4,
    energy: "peak",
    hint: "Deep Learning, Surrogate Modelling, Reinforcement Learning.",
  },
  {
    id: "ps",
    label: "Problem Solving",
    color: "#E89B4F",
    target: 4,
    energy: "steady",
    hint: "Euler, Codeforces.",
  },
  {
    id: "ta",
    label: "TA: Aerodynamics of Flight",
    color: "#C9A66B",
    target: 2,
    energy: "low",
    activeFrom: "2027-01-04",
    hint: "Extra grading, doubt sessions, and prep beyond the fixed 6h/wk TA classes & lab.",
  },
];

// Recurring weekly routine: meals & tea are set.
// Add your fixed 3-Credit Elective lectures and Aerodynamics of Flight TA classes/lab
// under Settings → Weekly routine once slots are finalized on Jan 4.
export const DEFAULT_EVENTS = [
  { id: "ev-breakfast", title: "Breakfast", kind: "meal", category: "", days: [...WEEK_ORDER], start: "07:45", end: "08:15", detail: "Mess" },
  { id: "ev-lunch", title: "Lunch", kind: "meal", category: "", days: [...WEEK_ORDER], start: "13:00", end: "13:25", detail: "Mess" },
  { id: "ev-tea", title: "Tea & intentional unplug", kind: "break", category: "", days: [...WEEK_ORDER], start: "17:00", end: "17:20", detail: "" },
  { id: "ev-dinner", title: "Dinner", kind: "meal", category: "", days: [...WEEK_ORDER], start: "20:30", end: "21:10", detail: "Mess" },
];

export const DEFAULT_PATTERNS = {
  Mon: ["mtp2", "mtp2", "mtp2", "ml", "elective", "fluid", "ps"],
  Tue: ["mtp2", "mtp2", "mtp2", "elective", "ml", "ps", "ta"],
  Wed: ["mtp2", "mtp2", "mtp2", "ml", "fluid", "elective", "ps"],
  Thu: ["mtp2", "mtp2", "mtp2", "elective", "fluid", "ml", "ta"],
  Fri: ["mtp2", "mtp2", "mtp2", "elective", "ps", "fluid", "ta"],
  Sat: ["mtp2", "mtp2", "mtp2", "mtp2", "ml", "fluid", "ps", "elective"],
  Sun: ["mtp2", "mtp2", "mtp2", "mtp2", "ml", "fluid", "ps"],
};

export const DEFAULT_MILESTONES = [
  {
    id: "ms-sem2-drop",
    category: "elective",
    title: "Finalize 3-credit elective (Last date for course drop)",
    dueDate: "2027-01-12",
    priority: "important",
    sessions: 1,
    notes: "Confirm final 3-credit course and add its lecture slots to Weekly routine.",
  },
  {
    id: "ms-sem2-midsem",
    category: "elective",
    title: "Mid-semester examinations (Feb 22–27)",
    dueDate: "2027-02-22",
    priority: "important",
    sessions: 6,
    notes: "Includes 3-credit elective prep and TA grading window.",
  },
  {
    id: "ms-sem2-mtp-mid",
    category: "mtp2",
    title: "MTP-2 Mid-term evaluation (Mar 12–13)",
    dueDate: "2027-03-12",
    priority: "important",
    sessions: 8,
    notes: "No regular classes on Mar 12–13.",
  },
  {
    id: "ms-sem2-mtp-report",
    category: "mtp2",
    title: "MTP-2 Report submission",
    dueDate: "2027-04-29",
    priority: "important",
    sessions: 10,
    notes: "Last teaching day (works as Friday timetable).",
  },
  {
    id: "ms-sem2-endsem",
    category: "elective",
    title: "End-semester examinations (May 1–7)",
    dueDate: "2027-05-01",
    priority: "important",
    sessions: 8,
    notes: "Buffer days on Apr 30 and May 8.",
  },
  {
    id: "ms-sem2-mtp-viva",
    category: "mtp2",
    title: "MTP-2 Project viva-voce (May 10–11)",
    dueDate: "2027-05-10",
    priority: "important",
    sessions: 6,
    notes: "Final thesis defense.",
  },
];

export function makeDefaultState() {
  return {
    version: 1,
    settings: { ...DEFAULT_SETTINGS },
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    events: DEFAULT_EVENTS.map((e) => ({ ...e, days: [...e.days] })),
    patterns: Object.fromEntries(Object.entries(DEFAULT_PATTERNS).map(([k, v]) => [k, [...v]])),
    plans: {},
    outcomes: {},
    tasks: [],
    milestones: DEFAULT_MILESTONES.map((m) => ({ ...m })),
    tests: [],
    disruptions: [],
    logs: [],
    logTags: [...DEFAULT_LOG_TAGS],
  };
}
