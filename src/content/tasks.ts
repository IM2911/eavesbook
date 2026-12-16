/**
 * The maintenance jobs. One list feeds the calendar, the seasonal checklists, the "how often" table
 * and the home page, so a job and its interval are written once.
 *
 * Months are for the Northern Hemisphere (1 = January). The calendar shifts them by six months for
 * the Southern Hemisphere (lib/months.ts). Every interval comes from the source linked to the job;
 * where no official source sets one (gutters), the job says it is common practice.
 */

export interface Source {
  title: string;
  url: string;
}

export const SOURCES = {
  usfaSmoke: { title: "U.S. Fire Administration — Smoke alarms", url: "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/" },
  cpscCo: { title: "U.S. Consumer Product Safety Commission — CO alarms", url: "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/CO-Alarms" },
  energyStar: { title: "ENERGY STAR — Heating and cooling maintenance checklist", url: "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist" },
  usfaDryer: { title: "U.S. Fire Administration — Clothes dryer fire safety (PDF)", url: "https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf" },
  cpscDryer: { title: "U.S. Consumer Product Safety Commission — Overheated clothes dryers can cause fires (PDF)", url: "https://www.cpsc.gov/s3fs-public/5022.pdf" },
  aoSmith: { title: "A. O. Smith — Water heater maintenance guide (manufacturer)", url: "https://www.hotwater.com/info-center/water-heater-maintenance.html" },
  femaWinter: { title: "FEMA — How can winterizing your home help you prepare? (PDF)", url: "https://www.fema.gov/sites/default/files/documents/fema_dr-4749-il-winterizing-your-home.pdf" },
  illinoisPipes: { title: "University of Illinois Extension — Water pipes", url: "https://extension.illinois.edu/disasters/water-pipes" },
  oshaLadder: { title: "OSHA — Portable ladder safety QuickCard (PDF)", url: "https://www.osha.gov/sites/default/files/publications/portable_ladder_qc.pdf" },
} satisfies Record<string, Source>;

export type Cadence = "every-load" | "monthly" | "yearly" | "twice-yearly" | "winter";
export type SeasonId = "spring" | "summer" | "autumn" | "winter";

export interface Task {
  id: string;
  title: string;
  /** One or two sentences: what to do and why. */
  why: string;
  cadence: Cadence;
  /** The interval as the "how often" table prints it. */
  interval: string;
  /** Northern Hemisphere months the job is listed in (1–12). Empty: not a calendar job (every load). */
  months: number[];
  guide?: string;
  source: Source;
  /** True when the interval is common practice, not set by the source. */
  practice?: boolean;
}

const ALL_MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const TASKS: Task[] = [
  // Every month
  {
    id: "test-smoke-alarms",
    title: "Test every smoke alarm",
    why: "Press the test button on each alarm and listen for the full sound. The U.S. Fire Administration asks for a test every month, whatever the alarm's type.",
    cadence: "monthly",
    interval: "Every month",
    months: ALL_MONTHS,
    guide: "how-to-test-smoke-and-carbon-monoxide-alarms",
    source: SOURCES.usfaSmoke,
  },
  {
    id: "test-co-alarms",
    title: "Test every carbon monoxide alarm",
    why: "The CPSC recommends a monthly test. CO alarms belong on every level of the home and outside sleeping areas.",
    cadence: "monthly",
    interval: "Every month",
    months: ALL_MONTHS,
    guide: "how-to-test-smoke-and-carbon-monoxide-alarms",
    source: SOURCES.cpscCo,
  },
  {
    id: "check-hvac-filter",
    title: "Look at the furnace, heat pump or AC filter",
    why: "ENERGY STAR says to inspect, clean or change the filter once a month. A clogged filter makes the system work harder for the same heat.",
    cadence: "monthly",
    interval: "Every month",
    months: ALL_MONTHS,
    guide: "how-often-to-change-your-furnace-filter",
    source: SOURCES.energyStar,
  },
  // Every load (how-often table only)
  {
    id: "clean-lint-filter",
    title: "Clean the dryer's lint filter",
    why: "The U.S. Fire Administration says to clean it before and after each cycle, and never to run the dryer without it.",
    cadence: "every-load",
    interval: "Every load",
    months: [],
    guide: "dryer-vent-cleaning-and-fire-safety",
    source: SOURCES.usfaDryer,
  },
  // Winter
  {
    id: "check-alarm-dates",
    title: "Read the manufacture date on each smoke alarm",
    why: "Smoke alarms need replacing 10 years from the date printed on the back. January is an easy month to remember it.",
    cadence: "yearly",
    interval: "Once a year (replace at 10 years)",
    months: [1],
    guide: "how-to-test-smoke-and-carbon-monoxide-alarms",
    source: SOURCES.usfaSmoke,
  },
  {
    id: "heat-at-55",
    title: "Keep the heating at 55°F (13°C) or higher in cold spells",
    why: "Even when you are away, a house kept at 55°F or more stays above freezing, which protects the pipes inside the walls.",
    cadence: "winter",
    interval: "Every cold spell",
    months: [12, 1, 2],
    guide: "how-to-keep-pipes-from-freezing",
    source: SOURCES.femaWinter,
  },
  {
    id: "find-water-shutoff",
    title: "Find the main water shut-off and try it",
    why: "If a pipe bursts, the minutes it takes to find the valve are the minutes the water is running. FEMA lists it in its winter checklist.",
    cadence: "yearly",
    interval: "Once a year",
    months: [12],
    guide: "how-to-keep-pipes-from-freezing",
    source: SOURCES.femaWinter,
  },
  {
    id: "clear-heat-sources",
    title: "Keep anything that burns three feet from heaters",
    why: "FEMA's rule for furnaces, stoves, fireplaces and space heaters: three feet of clear space around each, all winter.",
    cadence: "yearly",
    interval: "Every heating season",
    months: [12],
    guide: "yearly-check-for-fireplaces-and-heaters",
    source: SOURCES.femaWinter,
  },
  // Spring
  {
    id: "flush-water-heater",
    title: "Flush sediment out of the tank water heater",
    why: "A. O. Smith says most tank water heaters need flushing at least once a year, and more often in hard-water areas. Follow your own heater's manual.",
    cadence: "yearly",
    interval: "At least once a year",
    months: [3],
    guide: "how-to-flush-a-water-heater",
    source: SOURCES.aoSmith,
  },
  {
    id: "test-tp-valve",
    title: "Test the water heater's relief valve",
    why: "The temperature and pressure relief valve lets the tank vent if it overheats. A. O. Smith asks owners to check it once a year, following the label on the valve.",
    cadence: "yearly",
    interval: "Once a year",
    months: [3],
    guide: "how-to-flush-a-water-heater",
    source: SOURCES.aoSmith,
  },
  {
    id: "check-anode-rod",
    title: "Inspect the water heater's anode rod",
    why: "The anode rod corrodes so the tank does not. A. O. Smith recommends a yearly look and a new rod once the core wire shows.",
    cadence: "yearly",
    interval: "Once a year",
    months: [3],
    guide: "how-to-flush-a-water-heater",
    source: SOURCES.aoSmith,
  },
  {
    id: "cooling-checkup",
    title: "Have the cooling system checked before summer",
    why: "ENERGY STAR recommends a yearly pre-season check-up, the cooling side in spring: coils, refrigerant, drain and controls.",
    cadence: "yearly",
    interval: "Once a year, in spring",
    months: [4],
    guide: "what-a-heating-and-cooling-tune-up-covers",
    source: SOURCES.energyStar,
  },
  {
    id: "clean-gutters-spring",
    title: "Clear the gutters and downspouts",
    why: "Spring rain finds every blockage the winter left. Twice a year is the usual practice, more under trees. Work from a ladder set up the way OSHA describes.",
    cadence: "twice-yearly",
    interval: "Twice a year, spring and autumn",
    months: [4],
    guide: "how-to-clean-gutters-safely",
    source: SOURCES.oshaLadder,
    practice: true,
  },
  // Summer
  {
    id: "check-dryer-vent",
    title: "Check the dryer vent from end to end",
    why: "Make sure the duct behind the dryer is not crushed and the outdoor flap opens while it runs, then clean the duct and behind the machine.",
    cadence: "yearly",
    interval: "Once a year, and whenever drying slows down",
    months: [6],
    guide: "dryer-vent-cleaning-and-fire-safety",
    source: SOURCES.usfaDryer,
  },
  {
    id: "replace-foil-duct",
    title: "Replace plastic or foil dryer duct with metal",
    why: "The CPSC notes that most manufacturers specify rigid or semi-rigid metal duct, which traps less lint and does not crush as easily.",
    cadence: "yearly",
    interval: "Once, then check yearly",
    months: [7],
    guide: "dryer-vent-cleaning-and-fire-safety",
    source: SOURCES.cpscDryer,
  },
  {
    id: "book-heating-checkup",
    title: "Book the heating check-up for early autumn",
    why: "Pre-season means before the first cold week, when every technician is busy. Booking in summer gets you a date in September.",
    cadence: "yearly",
    interval: "Once a year",
    months: [8],
    guide: "what-a-heating-and-cooling-tune-up-covers",
    source: SOURCES.energyStar,
  },
  // Autumn
  {
    id: "heating-checkup",
    title: "Have the heating system checked",
    why: "ENERGY STAR puts the heating check in autumn: gas or oil connections, gas pressure, burner combustion and the heat exchanger.",
    cadence: "yearly",
    interval: "Once a year, in autumn",
    months: [9],
    guide: "what-a-heating-and-cooling-tune-up-covers",
    source: SOURCES.energyStar,
  },
  {
    id: "inspect-fireplace",
    title: "Have the fireplace, chimney and stoves inspected",
    why: "FEMA asks for every heat source to be inspected and cleaned each year by a qualified professional, before the first fire.",
    cadence: "yearly",
    interval: "Once a year",
    months: [9],
    guide: "yearly-check-for-fireplaces-and-heaters",
    source: SOURCES.femaWinter,
  },
  {
    id: "replace-alarm-batteries",
    title: "Put new batteries in alarms that take them",
    why: "Alarms with 9-volt batteries, and the backup battery in hard-wired ones, need a new battery at least once a year.",
    cadence: "yearly",
    interval: "Once a year",
    months: [10],
    guide: "how-to-test-smoke-and-carbon-monoxide-alarms",
    source: SOURCES.usfaSmoke,
  },
  {
    id: "clean-gutters-autumn",
    title: "Clear the gutters after the leaves fall",
    why: "Leaves left in a gutter hold water against the roof edge all winter. Twice a year is the usual practice, more under trees.",
    cadence: "twice-yearly",
    interval: "Twice a year, spring and autumn",
    months: [11],
    guide: "how-to-clean-gutters-safely",
    source: SOURCES.oshaLadder,
    practice: true,
  },
  {
    id: "disconnect-hoses",
    title: "Drain and disconnect the garden hoses",
    why: "FEMA's winter list: drain the hoses, take them off the outdoor faucets and cover the faucets before the first freeze.",
    cadence: "yearly",
    interval: "Once a year, before the first freeze",
    months: [11],
    guide: "how-to-keep-pipes-from-freezing",
    source: SOURCES.femaWinter,
  },
  {
    id: "insulate-pipes",
    title: "Insulate pipes on outside walls, in crawl spaces and attics",
    why: "Illinois Extension names these as the pipes most likely to freeze. Foam sleeves or UL-approved heat tape protect them.",
    cadence: "yearly",
    interval: "Once a year, before the first freeze",
    months: [11],
    guide: "how-to-keep-pipes-from-freezing",
    source: SOURCES.illinoisPipes,
  },
];

export const CALENDAR_TASKS = TASKS.filter((t) => t.months.length > 0);

export interface Season {
  id: SeasonId;
  name: string;
  /** Northern Hemisphere months. */
  months: [number, number, number];
  line: string;
}

export const SEASONS: Season[] = [
  { id: "spring", name: "Spring", months: [3, 4, 5], line: "Wake the house up: the water heater, the cooling check and the gutters winter filled." },
  { id: "summer", name: "Summer", months: [6, 7, 8], line: "The quiet season: the dryer vent, the duct behind it and the heating date booked early." },
  { id: "autumn", name: "Autumn", months: [9, 10, 11], line: "Get ready for cold: the heating check, the chimney, new batteries, hoses off and pipes wrapped." },
  { id: "winter", name: "Winter", months: [12, 1, 2], line: "Keep it warm and dry: the heat at 55°F, the shut-off found and the alarm dates read." },
];

export function getSeason(id: string): Season | undefined {
  return SEASONS.find((s) => s.id === id);
}

/** Jobs listed in a Northern Hemisphere month. */
export function tasksForMonth(month: number): Task[] {
  return CALENDAR_TASKS.filter((t) => t.months.includes(month));
}

/** The season's own jobs (monthly ones are listed once, separately). */
export function seasonalTasks(season: Season): Task[] {
  return CALENDAR_TASKS.filter((t) => t.cadence !== "monthly" && t.months.some((m) => season.months.includes(m)));
}

export const MONTHLY_TASKS = TASKS.filter((t) => t.cadence === "monthly");
