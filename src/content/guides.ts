/**
 * Guides. Every interval, temperature and distance is taken from the linked source; where a guide
 * gives common practice instead (gutters), it says so. Nothing here replaces the manual for your own
 * appliance or a qualified professional.
 */
import { SOURCES, type Source } from "./tasks";

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string;
  navLabel: string;
  metaTitle: string;
  description: string;
  published: string;
  updated: string;
  summary: string;
  /** Photograph for cards, from public/assets/img. */
  image?: { src: string; large: string; alt: string };
  sections: GuideSection[];
  sources: Source[];
}

const D = "2026-12-16";

export const GUIDES: Guide[] = [
  {
    slug: "how-to-test-smoke-and-carbon-monoxide-alarms",
    title: "How to test smoke and carbon monoxide alarms",
    navLabel: "Smoke and CO alarms",
    metaTitle: "How to Test Smoke and Carbon Monoxide Alarms (and When to Replace Them)",
    description:
      "Test smoke and CO alarms every month, change batteries once a year and replace smoke alarms 10 years after their manufacture date. Where alarms go and what to do when one fails.",
    published: D,
    updated: D,
    summary: "A monthly press of a button, a yearly battery and a new alarm every ten years. The whole routine takes a few minutes.",
    image: { src: "/assets/img/photo-f134122808-960.webp", large: "/assets/img/photo-f134122808.webp", alt: "A round white smoke alarm fixed to a textured ceiling" },
    sections: [
      {
        heading: "The schedule in one table",
        paragraphs: ["Both U.S. safety agencies give the same rhythm for the alarms in a home. The only part that differs by model is when the whole unit is replaced, so check the label on yours."],
        table: {
          head: ["Job", "How often", "Source"],
          rows: [
            ["Test each smoke alarm", "Every month", "U.S. Fire Administration"],
            ["Test each CO alarm", "Every month", "CPSC"],
            ["New battery (9-volt alarms, backup battery in hard-wired ones)", "At least once a year", "USFA, CPSC"],
            ["Replace a smoke alarm", "10 years from its manufacture date", "USFA"],
            ["Replace a sealed 10-year lithium alarm", "As its manufacturer instructs", "USFA"],
          ],
        },
      },
      {
        heading: "How to run the monthly test",
        list: [
          "Tell everyone in the house first. A test is loud, and the point is that nobody ignores the real thing.",
          "Press and hold the test button on each alarm until it sounds. Use a broom handle for high ceilings rather than standing on a chair.",
          "Listen for the full alarm, not a chirp. A weak or short sound means the battery or the alarm needs replacing.",
          "If your alarms are interconnected, check that pressing one sets off the others.",
          "Write the date down, or tick it in the calendar, so next month starts from a known point.",
        ],
        ordered: true,
      },
      {
        heading: "Where the alarms should be",
        paragraphs: [
          "The U.S. Fire Administration asks for smoke alarms inside and outside each bedroom and sleeping area, and on every level of the home, including the basement. Mount them on the ceiling or high on the wall: smoke rises.",
          "The CPSC asks for carbon monoxide alarms on each level of the home and outside sleeping areas. It does not recommend them in attics or basements unless someone sleeps there. FEMA adds that CO incidents are more common in the colder months, when furnaces, portable heaters and generators are running.",
        ],
      },
      {
        heading: "Reading the date and replacing old alarms",
        paragraphs: [
          "Every smoke alarm has a manufacture date printed on the back. Take it down once a year, read it, and replace it once it is 10 years old, even if it still beeps when tested. Sensors age, and the test button only proves the horn and the battery work.",
          "Sealed lithium alarms that last 10 years are replaced as a whole unit, following the manufacturer's instructions. Carbon monoxide alarms also have a limited life; the date and the replacement interval are on the label and in the manual.",
        ],
      },
      {
        heading: "When an alarm chirps or fails",
        list: [
          "A single chirp every minute or so is usually a low battery. Replace it, then test again.",
          "An alarm that does not sound after a new battery, or that keeps chirping, should be replaced.",
          "Never take the battery out to stop nuisance alarms from cooking. Move the alarm further from the kitchen instead, or choose a model made for that spot.",
          "If a CO alarm sounds for real, get everyone outside into fresh air and call the emergency services from there.",
        ],
      },
    ],
    sources: [SOURCES.usfaSmoke, SOURCES.cpscCo, SOURCES.femaWinter],
  },
  {
    slug: "how-often-to-change-your-furnace-filter",
    title: "How often to change your furnace filter",
    navLabel: "Furnace and AC filters",
    metaTitle: "How Often to Change Your Furnace or AC Filter",
    description:
      "ENERGY STAR says to inspect, clean or change your furnace, heat pump or central AC filter once a month. How to check it, how to change it and when to change it sooner.",
    published: D,
    updated: D,
    summary: "Look at it every month and change it when it is dirty. That is the whole rule, and most homes break it.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "ENERGY STAR's maintenance checklist says to inspect, clean or change the air filter in a central air conditioner, furnace or heat pump once a month. FEMA's winter checklist says the same for furnace and heat pump filters: once a month or as needed.",
          "Notice what the rule is: a monthly look, not a fixed replacement date. How fast a filter fills depends on the filter, the house and how hard the system runs, so the honest schedule is to check every month and replace it when it is dirty. During the peak of winter and summer that will be more often than in spring and autumn.",
        ],
      },
      {
        heading: "Why a dirty filter costs you",
        paragraphs: [
          "ENERGY STAR notes that a dirty filter slows the flow of air and makes the system work harder to keep you warm or cool, which wastes energy and can lead to early failure of the equipment. Its checklist also warns that airflow problems can cut a system's efficiency by up to 15 percent.",
        ],
      },
      {
        heading: "How to check and change it",
        list: [
          "Turn the system off at the thermostat before you open anything.",
          "Find the filter. It sits in a slot on the furnace or air handler, or behind a return-air grille in a wall or ceiling.",
          "Pull it out and hold it up to a light. If you cannot see light through it, or it is grey with dust, it is time.",
          "Read the size printed on the frame (for example 16 × 25 × 1) and buy the same size.",
          "Slide the new filter in with the arrow on its frame pointing in the direction the air flows, towards the furnace.",
          "Write the date on the frame, so next month you know how long this one lasted.",
        ],
        ordered: true,
      },
      {
        heading: "When to check more often",
        list: [
          "The middle of the heating or cooling season, when the system runs for hours a day.",
          "Pets that shed, or a house with a lot of dust from building work.",
          "Anyone in the house with allergies or asthma, who may want a cleaner filter in place.",
        ],
        paragraphs: ["Washable filters are cleaned rather than replaced: follow the maker's instructions and let them dry completely before they go back in."],
      },
    ],
    sources: [SOURCES.energyStar, SOURCES.femaWinter],
  },
  {
    slug: "what-a-heating-and-cooling-tune-up-covers",
    title: "What a heating and cooling tune-up covers",
    navLabel: "HVAC tune-ups",
    metaTitle: "Heating and Cooling Tune-Up: What It Covers and When to Book It",
    description:
      "ENERGY STAR recommends a yearly pre-season check-up: the cooling system in spring and the heating system in autumn. What the technician checks and what you can do yourself.",
    published: D,
    updated: D,
    summary: "Cooling in spring, heating in autumn, both before the rush. Here is what the visit should include, so you know what you paid for.",
    sections: [
      {
        heading: "When to book it",
        paragraphs: [
          "ENERGY STAR recommends an annual pre-season check-up by a contractor: the cooling system in spring and the heating system in autumn. Pre-season is the point. Technicians are busiest in the first hot or cold week of the year, and that is also when a neglected system tends to fail.",
          "The calendar on this site lists the cooling check in April, the heating check in September, and a reminder in August to book the heating visit before the autumn rush.",
        ],
      },
      {
        heading: "What every check-up should include",
        list: ["Thermostat settings, so the system runs when you expect it to.", "Electrical connections, tightened and measured.", "Lubrication of moving parts.", "The condensate drain, cleared so water does not back up.", "System controls, including a start-up and shut-down cycle."],
      },
      {
        heading: "The cooling side (spring)",
        list: ["Cleaning the indoor and outdoor coils, where dirt cuts the system's ability to move heat.", "Checking the refrigerant level.", "Cleaning and adjusting the blower so the right amount of air reaches each room."],
      },
      {
        heading: "The heating side (autumn)",
        list: ["Gas or oil connections, checked for leaks.", "Gas pressure.", "Burner combustion.", "The heat exchanger, where a crack can let combustion gases into the air you breathe."],
        paragraphs: ["Because of that last point, the heating visit is also a good moment to test your carbon monoxide alarms and to read the dates on them."],
      },
      {
        heading: "What you can do between visits",
        paragraphs: [
          "Check the filter every month (see our filter guide), keep the outdoor unit clear of leaves and plants, and keep anything that can burn at least three feet from the furnace, as FEMA advises for every heat source.",
        ],
      },
    ],
    sources: [SOURCES.energyStar, SOURCES.femaWinter],
  },
  {
    slug: "how-to-clean-gutters-safely",
    title: "How to clean gutters safely",
    navLabel: "Gutters",
    metaTitle: "How to Clean Gutters Safely (Ladder Rules Included)",
    description:
      "Clean gutters and downspouts in spring and autumn, more often under trees, and set up the ladder the way OSHA describes: 4 to 1, three feet above the edge, three points of contact.",
    published: D,
    updated: D,
    summary: "The gutter is the easy part. The ladder is where people get hurt, so most of this guide is about the ladder.",
    image: { src: "/assets/img/photo-f148266906-960.webp", large: "/assets/img/photo-f148266906-1440.webp", alt: "A metal gutter along a roof edge with autumn leaves caught in it" },
    sections: [
      {
        heading: "How often",
        paragraphs: [
          "There is no official interval for gutters. The common practice is twice a year: in spring, to clear what winter left before the spring rain, and in late autumn, after the leaves have fallen. Houses under trees, especially pines, need it more often.",
          "Signs you have waited too long: water spilling over the edge in rain, plants growing in the gutter, stains on the wall below, or a downspout that drips instead of flowing.",
        ],
      },
      {
        heading: "Set up the ladder properly",
        paragraphs: ["These are OSHA's rules for portable ladders. They are written for workplaces, and they fit a gutter job at home exactly."],
        list: [
          "Inspect the ladder before every use. A damaged ladder does not get used until it is repaired or replaced.",
          "Stand it on stable, level ground. Never on boxes, a barrel or anything else to gain height.",
          "Set the base a quarter of the working length away from the wall: for every four feet of height, one foot out.",
          "When you climb onto a surface, the ladder must reach at least three feet above the point where it rests.",
          "Keep three points of contact while climbing: two hands and a foot, or two feet and a hand. Face the ladder.",
          "Do not stand on the top three rungs of a straight or extension ladder, and do not use a stepladder folded and leaned against a wall.",
          "Look up before you lift: keep metal ladders away from overhead power lines.",
        ],
      },
      {
        heading: "Clearing the gutter",
        list: [
          "Wear gloves; old gutters have sharp edges and the debris is often rotten.",
          "Start near a downspout and scoop towards you, into a bucket hung on the ladder or onto a tarp below.",
          "Move the ladder often. Leaning out sideways is how ladders slide.",
          "Flush the gutter with a hose when it is clear, and watch the water run to the downspout.",
          "If the downspout is blocked, run the hose up it from the bottom, or tap it to loosen the plug.",
        ],
        ordered: true,
      },
      {
        heading: "When to call someone",
        paragraphs: [
          "Two-storey gutters, a steep or wet roof, a soft or sloping base for the ladder, or any doubt about your balance are all good reasons to hire the job out. A fall from a ladder costs far more than a gutter cleaning.",
        ],
      },
    ],
    sources: [SOURCES.oshaLadder],
  },
  {
    slug: "dryer-vent-cleaning-and-fire-safety",
    title: "Dryer vent cleaning and fire safety",
    navLabel: "Dryer vents",
    metaTitle: "Dryer Vent Cleaning and Fire Safety: Lint, Ducts and the Outdoor Flap",
    description:
      "Clean the lint filter before and after every load, check the vent behind the dryer and the outdoor flap, and replace foil or plastic duct with metal. The steps from the USFA and the CPSC.",
    published: D,
    updated: D,
    summary: "Lint burns, and it collects where you never look. Two minutes a load and one proper check a year keep it where it belongs.",
    sections: [
      {
        heading: "Why lint matters",
        paragraphs: [
          "The CPSC explains how dryer fires start: lint builds up in the dryer or the exhaust duct, blocks the flow of air and lets heat build up. The U.S. Fire Administration puts it plainly: you are at higher risk of a dryer fire if you do not clean the lint filter and the dryer vent.",
        ],
      },
      {
        heading: "Every load",
        list: ["Clean the lint filter before and after each cycle, as the USFA advises.", "Never run the dryer without the filter in place.", "Keep the area around the dryer clear of clutter."],
      },
      {
        heading: "The yearly check",
        list: [
          "Pull the dryer out and look at the duct behind it. It should not be damaged, crushed or kinked.",
          "Clean behind and under the dryer, where lint builds up.",
          "Go outside while the dryer runs and check that the vent flap opens and air is coming out. If it is not, the vent or the duct may be blocked.",
          "To clear a blockage you may need to disconnect the duct from the dryer. Reconnect it to both the dryer and the outside vent before you use the dryer again.",
          "Have a qualified service person clean the inside of the dryer cabinet from time to time.",
        ],
        ordered: true,
      },
      {
        heading: "Warning signs between checks",
        paragraphs: [
          "The CPSC lists two: clothes still damp at the end of a normal cycle, and drying that takes longer than it used to. Either can mean the lint screen or the exhaust duct is blocked. Check it before the next load.",
        ],
      },
      {
        heading: "Replace foil and plastic duct",
        paragraphs: [
          "If the duct behind your dryer is the flexible white plastic or silver foil kind, replace it. The CPSC notes that most manufacturers specify rigid or corrugated semi-rigid metal duct, which gives the best airflow; plastic and foil trap lint more easily and crush or kink, which can cut the airflow sharply.",
        ],
      },
    ],
    sources: [SOURCES.usfaDryer, SOURCES.cpscDryer],
  },
  {
    slug: "how-to-flush-a-water-heater",
    title: "How to flush a water heater",
    navLabel: "Water heaters",
    metaTitle: "How to Flush a Tank Water Heater (and Check the Relief Valve and Anode)",
    description:
      "Most tank water heaters need flushing at least once a year, the relief valve a yearly test and the anode rod a yearly look. The steps, with the cautions that matter.",
    published: D,
    updated: D,
    summary: "Sediment settles at the bottom of every tank. Draining it once a year keeps the heater quieter, more efficient and alive for longer.",
    image: { src: "/assets/img/photo-f101701079-960.webp", large: "/assets/img/photo-f101701079.webp", alt: "Two water heaters mounted on an outside wall behind a metal grille" },
    sections: [
      {
        heading: "How often, and why",
        paragraphs: [
          "A. O. Smith, one of the largest water heater makers, says most tank water heaters need flushing at least once a year, and more often where the water is hard. Minerals in the water settle at the bottom of the tank as sediment, which insulates the water from the burner or element and can make the tank rumble and work harder.",
          "Tankless heaters are not flushed the same way: they are descaled, following their own manual. Whatever kind you have, your heater's manual comes first.",
        ],
      },
      {
        heading: "Flushing a tank, step by step",
        list: [
          "Turn the heater off: the gas control to pilot or off, or the electricity off at the breaker. An electric element switched on in an empty tank burns out.",
          "Close the cold-water supply valve at the top of the heater.",
          "Open a hot tap somewhere in the house to let air in.",
          "Connect a garden hose to the drain valve at the bottom and run it to a floor drain or outside. The water is hot: keep hands, children and pets away from the outlet.",
          "Open the drain valve and let the tank drain until the water runs clear.",
          "Close the drain valve, remove the hose and open the cold supply to refill. Leave the hot tap open until water runs from it steadily, with no spitting air.",
          "Only then turn the gas or the power back on.",
        ],
        ordered: true,
      },
      {
        heading: "Test the relief valve",
        paragraphs: [
          "The temperature and pressure relief valve is the tank's safety outlet. A. O. Smith asks owners to inspect it once a year, and to have a professional check it every five years. Follow the instructions on the valve's label: usually you lift the lever a few times and check that water discharges through the pipe and stops when you let go. Stand clear: the water is hot. If it does not discharge, or keeps dripping afterwards, call a plumber.",
        ],
      },
      {
        heading: "Look at the anode rod",
        paragraphs: [
          "The anode rod is a metal rod inside the tank that corrodes so the steel tank does not. A. O. Smith recommends inspecting it once a year and replacing it when it shows heavy wear or several inches of bare core wire. Removing it takes a large socket and some force; if the fitting will not move, it is a job for a plumber.",
        ],
      },
    ],
    sources: [SOURCES.aoSmith],
  },
  {
    slug: "how-to-keep-pipes-from-freezing",
    title: "How to keep pipes from freezing",
    navLabel: "Frozen pipes",
    metaTitle: "How to Keep Pipes from Freezing: The Autumn and Cold-Snap Checklist",
    description:
      "Drain and disconnect hoses, insulate exposed pipes, keep the heat at 55°F or higher and know where the main shut-off is. FEMA's and Illinois Extension's steps for winter.",
    published: D,
    updated: D,
    summary: "Water expands when it freezes and splits pipes from the inside. A few jobs in November and one rule for cold nights prevent most of it.",
    image: { src: "/assets/img/photo-f153509542-960.webp", large: "/assets/img/photo-f153509542-1440.webp", alt: "A stone house with a red door under fresh snow among pine trees" },
    sections: [
      {
        heading: "Before the first freeze",
        list: [
          "Drain the garden hoses, disconnect them from the outdoor faucets and cover the faucets, as FEMA advises. A hose left on traps water in the faucet and the pipe behind it.",
          "If an outdoor faucet has its own shut-off valve inside, close it and open the faucet outside to let the line drain.",
          "Insulate the pipes most likely to freeze: those near outside walls, in crawl spaces and in the attic, as Illinois Extension lists them. Foam sleeves work, or heat tape that is UL approved.",
          "Find the main water shut-off valve and make sure it turns. FEMA's checklist asks everyone to learn how to shut it off in an emergency.",
        ],
      },
      {
        heading: "During a cold spell",
        list: [
          "Keep the heat on and set no lower than 55°F (13°C), even when you are away. Illinois Extension and FEMA both give that figure.",
          "On the coldest nights, let water trickle from a faucet on an outside wall.",
          "Open the cabinet doors under sinks on outside walls so warm air reaches the pipes.",
        ],
      },
      {
        heading: "If a pipe freezes",
        list: [
          "If a tap gives only a trickle in freezing weather, suspect a frozen pipe and leave the tap open.",
          "Warm the pipe gently, starting nearest the tap: a hair dryer, warm towels or a space heater kept at a safe distance.",
          "Never use an open flame or a torch, which Illinois Extension warns against. It can start a fire, and boiling water inside a pipe can make it burst.",
          "If you cannot find the frozen section, or a pipe has split, shut off the main valve and call a plumber.",
        ],
      },
      {
        heading: "Worth considering",
        paragraphs: [
          "FEMA also mentions water-leak sensors, emergency pressure-release valves and automatic water shut-offs, which can limit the damage if a pipe bursts while nobody is home.",
        ],
      },
    ],
    sources: [SOURCES.femaWinter, SOURCES.illinoisPipes],
  },
  {
    slug: "yearly-check-for-fireplaces-and-heaters",
    title: "The yearly check for fireplaces, chimneys and heaters",
    navLabel: "Fireplaces and heaters",
    metaTitle: "Yearly Check for Fireplaces, Chimneys and Heaters Before Winter",
    description:
      "Have every heat source inspected and cleaned each year by a qualified professional, keep three feet of clear space around it and check the flue damper. FEMA's winter steps.",
    published: D,
    updated: D,
    summary: "Home heating is the second leading cause of home fires, according to FEMA. One professional visit a year and a three-foot rule cover most of the risk.",
    image: { src: "/assets/img/photo-f24892683-960.webp", large: "/assets/img/photo-f24892683.webp", alt: "A red brick chimney with a metal cap on a red shingle roof against a blue sky" },
    sections: [
      {
        heading: "Why before winter",
        paragraphs: [
          "FEMA notes that home heating is the second leading cause of home fires, and that winter is when most home fires happen. A chimney that has not been looked at since last spring may hold soot, a bird's nest or a cracked liner, and the first fire of the year is when you find out.",
        ],
      },
      {
        heading: "Book the inspection",
        paragraphs: [
          "FEMA asks for every heat source to be inspected and cleaned every year by a qualified professional: fireplaces, wood and pellet stoves, chimneys and furnaces. September is a sensible month for it, before the first cold week fills every diary.",
        ],
      },
      {
        heading: "What you can check yourself",
        list: [
          "Keep anything that can burn at least three feet from every heat source: furniture, curtains, firewood, laundry and Christmas decorations.",
          "Make sure vents are clean and not blocked.",
          "Check the seal on the fireplace flue damper and make it as snug as possible, as FEMA suggests; an open damper on a cold fireplace pulls warm air out of the house.",
          "Dust heaters and the area around them. FEMA notes that dust building up in heat sources can be a fire hazard.",
          "If you heat with oil or propane, keep track of the tank level through the winter.",
        ],
      },
      {
        heading: "Alarms go with heat",
        paragraphs: [
          "FEMA links the two in its winter list: install and maintain smoke alarms and carbon monoxide alarms, with CO alarms on each floor. Half of the CO incidents reported to fire departments happen between November and February, FEMA says. Test the alarms monthly and read their dates once a year (see our alarm guide).",
        ],
      },
    ],
    sources: [SOURCES.femaWinter, SOURCES.usfaSmoke],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
