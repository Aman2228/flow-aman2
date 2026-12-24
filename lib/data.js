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
  examName: "MTP-1 review",
  examDate: "2026-11-30",
  timeFormat: "12h",

  dayStart: "00:00",
  dayEnd: "23:59",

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
    id: "mtp",
    label: "MTP-1",
    color: "#4fd8c4",
    target: 10.5,
    energy: "peak",
    hint: "Thesis/project work: literature, experiments, coding, writing. Log real progress, not just reading.",
  },
  {
    id: "placement",
    label: "Placement",
    color: "#5FA8D3",
    target: 3.5,
    energy: "peak",
    hint: "Resume, aptitude, DSA practice, mock interviews.",
  },
  {
    id: "aml7800",
    label: "AML7800 (Deep Learning)",
    color: "#B98BC9",
    target: 8,
    energy: "peak",
    hint: "Assignments, paper reading, coding practice beyond the lecture and lab.",
  },
  {
    id: "mel7419",
    label: "MEL7419 (Comp. Heat Transfer)",
    color: "#7FBF9E",
    target: 7.5,
    energy: "steady",
    hint: "Problem sets, solver practice, review lecture notes.",
  },
  {
    id: "ta",
    label: "TA extra work",
    color: "#C9A66B",
    target: 2,
    energy: "low",
    hint: "Grading, doubt sessions, prep beyond the fixed Friday tutorial.",
  },
  {
    id: "planning",
    label: "Planning / recovery",
    color: "#9AA5B1",
    target: 1.5,
    energy: "low",
    hint: "Plan the week, review deadlines, clear the backlog.",
  },
];

export const DEFAULT_EVENTS = [
  { id: "ev-breakfast", title: "Breakfast", kind: "meal", category: "", days: [...WEEK_ORDER], start: "07:45", end: "08:15", detail: "Mess" },
  { id: "ev-tea", title: "Tea & intentional unplug", kind: "break", category: "", days: [...WEEK_ORDER], start: "17:00", end: "17:20", detail: "" },
  { id: "ev-dinner", title: "Dinner", kind: "meal", category: "", days: [...WEEK_ORDER], start: "20:30", end: "21:10", detail: "CSC → Hostel, then Mess" },
  { id: "ev-lunch", title: "Lunch", kind: "meal", category: "", days: ["Mon", "Tue", "Wed", "Thu", "Sat", "Sun"], start: "13:00", end: "13:25", detail: "Mess" },
  { id: "ev-lunch-fri", title: "Lunch", kind: "meal", category: "", days: ["Fri"], start: "12:00", end: "12:25", detail: "Mess" },
  { id: "ev-mon-aml-lec", title: "AML7800: Deep Learning for Mechanics", kind: "fixed", category: "", days: ["Mon"], start: "09:30", end: "11:00", detail: "LHC" },
  { id: "ev-mon-aml-lab", title: "AML7800 Lab: Deep Learning for Mechanics", kind: "fixed", category: "", days: ["Mon"], start: "14:00", end: "16:00", detail: "Blocks" },
  { id: "ev-tuewed-mel-lec", title: "MEL7419: Computational Heat Transfer", kind: "fixed", category: "", days: ["Tue", "Wed"], start: "10:00", end: "11:00", detail: "LHC" },
  { id: "ev-thu-aml-lec", title: "AML7800: Deep Learning for Mechanics", kind: "fixed", category: "", days: ["Thu"], start: "09:30", end: "11:00", detail: "LHC" },
  { id: "ev-thu-mel-lab", title: "MEL7419 Lab: Computational Heat Transfer", kind: "fixed", category: "", days: ["Thu"], start: "15:00", end: "17:00", detail: "CSC" },
  { id: "ev-fri-mel-lec", title: "MEL7419: Computational Heat Transfer", kind: "fixed", category: "", days: ["Fri"], start: "10:00", end: "11:00", detail: "LHC" },
  { id: "ev-fri-ta-tutorial", title: "TA Tutorial: MEL2012 Fluid Mechanics", kind: "fixed", category: "", days: ["Fri"], start: "13:00", end: "14:00", detail: "LHC" },
];

export const DEFAULT_PATTERNS = {
  Mon: ["mtp", "aml7800", "mtp", "mel7419", "mtp"],
  Tue: ["mtp", "mel7419", "mtp", "aml7800", "placement"],
  Wed: ["mtp", "mel7419", "mtp", "aml7800", "planning"],
  Thu: ["mtp", "aml7800", "mtp", "mel7419", "mtp"],
  Fri: ["mtp", "mel7419", "mtp", "ta", "placement"],
  Sat: ["mtp", "mtp", "aml7800", "mel7419", "mtp", "placement", "planning"],
  Sun: ["mtp", "mtp", "placement", "planning", "mtp"],
};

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
    milestones: [],
    tests: [],
    disruptions: [],
    logs: [],
    logTags: [...DEFAULT_LOG_TAGS],
  };
}
