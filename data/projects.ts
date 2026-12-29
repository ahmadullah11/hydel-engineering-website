import type { ImageKey } from "./images";

export const projectStatuses = ["Completed", "In progress"] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export const projectCategories = [
  "Water Supply & Sanitation",
  "Hydrology & Flood",
  "Hydropower",
  "Infrastructure & Buildings",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: number;
  title: string;
  client: string;
  location: string;
  status: ProjectStatus;
  duration: string;
  /** First and last calendar year of the project, used by the year filter. */
  years: [start: number, end: number];
  categories: ProjectCategory[];
  image: ImageKey;
  programme?: string;
  subAssignments?: string[];
};

/** Set to false once the stock photos in /public/images/projects are replaced with real ones. */
export const projectPhotosArePlaceholders = true;

const WSS: ProjectCategory = "Water Supply & Sanitation";
const FLOOD: ProjectCategory = "Hydrology & Flood";
const HYDRO: ProjectCategory = "Hydropower";
const INFRA: ProjectCategory = "Infrastructure & Buildings";

const KPRIISP = {
  programme:
    "Khyber Pakhtunkhwa Rural Investment & Institutional Support Project (KPRIISP)",
  client: "PHED / TCI–UEC JV / World Bank",
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Flood Recovery Programme: Water Supply Schemes Feasibility and Design",
    client: "UNDP",
    location: "Dadu, Sindh",
    status: "In progress",
    duration: "Nov 2026 – Feb 2027",
    years: [2026, 2027],
    categories: [WSS],
    image: "waterTank",
  },
  {
    id: 2,
    title:
      "Mega Water Supply Schemes, River Indus to UC Gumbat/Khushal Garh and Mir Habib Cheena to Meta Khan & Kacha Paka (Feasibility, Design & Construction)",
    client: "PHED KP",
    location: "Kohat",
    status: "In progress",
    duration: "Mar 2026 – Dec 2026",
    years: [2026, 2026],
    categories: [WSS],
    image: "riverHills",
  },
  {
    id: 3,
    title: "Feasibility Study, Mega Water Supply Scheme from Indus River to Darbukuch",
    client: "PHED KP",
    location: "Kohat",
    status: "In progress",
    duration: "Mar 2026 – Dec 2026",
    years: [2026, 2026],
    categories: [WSS],
    image: "pipeline",
  },
  {
    id: 4,
    title: "Drainage and Rainwater Harvesting Design for Custom Houses",
    client: "Custom House",
    location: "Peshawar, Mardan, Nowshera, Kohat",
    status: "Completed",
    duration: "Jun 2026 – Aug 2026",
    years: [2026, 2026],
    categories: [WSS],
    image: "stormPipes",
  },
  {
    id: 5,
    title:
      "Hangu Source Design via Climate Modelling, Transmission Main and Water Supply Design",
    client: "Provincial Housing Authority KP",
    location: "Hangu",
    status: "In progress",
    duration: "Sep 2026 – Dec 2026",
    years: [2026, 2026],
    categories: [WSS, FLOOD],
    image: "mountainStream",
  },
  {
    id: 6,
    title: "Design of 21 Irrigation Watercourses in Flood-Damaged Regions",
    client: "Planners Engineering Consultants (PEC) / UNDP",
    location: "Dadu, Sindh",
    status: "Completed",
    duration: "Jul 2026 – Nov 2026",
    years: [2026, 2026],
    categories: [FLOOD],
    image: "irrigationCanal",
  },
  {
    ...KPRIISP,
    id: 7,
    title: "Landi Kotal Sanitation Scheme",
    location: "Khyber",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "sewerPipes",
  },
  {
    ...KPRIISP,
    id: 8,
    title: "Mir Ali Sanitation Scheme",
    location: "North Waziristan",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "pipeTrench",
  },
  {
    ...KPRIISP,
    id: 9,
    title: "Inayat Kili Sanitation Scheme",
    location: "Bajaur",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "treatmentWorks",
  },
  {
    ...KPRIISP,
    id: 10,
    title: "Darra Adam Khel Sanitation Scheme",
    location: "Kohat",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "pipeRepair",
  },
  {
    ...KPRIISP,
    id: 11,
    title: "Makin Sanitation Scheme",
    location: "South Waziristan",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "stormPipes",
  },
  {
    ...KPRIISP,
    id: 12,
    title: "Shalozan & Parachinar Water Supply Scheme",
    location: "Kurram",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "mountainStream",
  },
  {
    ...KPRIISP,
    id: 13,
    title: "Bangi Wala Water Supply Scheme",
    location: "South Waziristan",
    status: "In progress",
    duration: "Jul 2026 – present",
    years: [2026, 2026],
    categories: [WSS],
    image: "waterTank",
  },
  {
    ...KPRIISP,
    id: 14,
    title: "Sadda-Sateen Water Supply Scheme",
    location: "Kurram",
    status: "Completed",
    duration: "Jan 2026 – Jun 2026",
    years: [2026, 2026],
    categories: [WSS],
    image: "pipeline",
  },
  {
    ...KPRIISP,
    id: 15,
    title: "Sadda-Sateen Sanitation Scheme",
    location: "Kurram",
    status: "Completed",
    duration: "Jan 2026 – Jun 2026",
    years: [2026, 2026],
    categories: [WSS],
    image: "treatmentPlant",
  },
  {
    ...KPRIISP,
    id: 16,
    title: "Bara Sanitation Scheme",
    location: "Khyber",
    status: "Completed",
    duration: "Jan 2026 – Jun 2026",
    years: [2026, 2026],
    categories: [WSS],
    image: "sewerPipes",
  },
  {
    id: 17,
    title:
      "Water Supply, Sewerage & Drainage Design, Taj Residencia Township (6000 Kanals)",
    client: "Dr. Qaisar Ali Associates",
    location: "Islamabad",
    status: "Completed",
    duration: "Apr 2025 – Apr 2026",
    years: [2025, 2026],
    categories: [WSS],
    image: "pipeTrench",
  },
  {
    id: 18,
    title:
      "Hydrological Study for Flood Protection/Access Road Bridge and Water Supply, Sewerage & Drainage Design, Bajaur Industrial Estate",
    client: "Lalazar Consultants",
    location: "Bajaur",
    status: "Completed",
    duration: "Feb 2025 – Apr 2025",
    years: [2025, 2025],
    categories: [FLOOD, WSS],
    image: "riverBridge",
  },
  {
    id: 19,
    title: "Novacare Hospital, DHA Phase V",
    client: "Dr. Qaisar Ali Associates",
    location: "Rawalpindi",
    status: "Completed",
    duration: "Jan 2025 – Feb 2025",
    years: [2025, 2025],
    categories: [INFRA],
    image: "engineeringPlans",
  },
  {
    id: 20,
    title: "Hydrological & Hydraulic Assessment of RCC Bridge at Kosht",
    client: "Dr. Qaisar Ali Associates",
    location: "Chitral",
    status: "Completed",
    duration: "Dec 2024",
    years: [2024, 2024],
    categories: [FLOOD, INFRA],
    image: "bridge",
  },
  {
    id: 21,
    title:
      "Aquifer Capacity Testing, Groundwater Modelling, Video Logging and Water Supply Situation Analysis, British High Commission",
    client: "GSK Consulting Engineers",
    location: "Islamabad",
    status: "Completed",
    duration: "Jun 2024 – Aug 2024",
    years: [2024, 2024],
    categories: [FLOOD, WSS],
    image: "boreholeRig",
  },
  {
    id: 22,
    title:
      "Climate-Inclusive Hydrological & Hydraulic Study, Shawal Datta Khel Road (42 km)",
    client: "Vista Engineering Consultants & Designers",
    location: "Waziristan",
    status: "Completed",
    duration: "May 2024 – Jun 2024",
    years: [2024, 2024],
    categories: [FLOOD, INFRA],
    image: "mountainRoad",
  },
  {
    id: 23,
    title:
      "Sewerage, Storm Drainage & Water Supply Design, Executive Block, Jalozai Housing Scheme",
    client: "Engineering & Technical Associates (ETA)",
    location: "Jalozai",
    status: "Completed",
    duration: "Jan 2024 – Feb 2024",
    years: [2024, 2024],
    categories: [WSS],
    image: "pipeRepair",
  },
  {
    id: 24,
    title: "Feasibility & Detailed Design of Flood Channels, PHA Hangu Township",
    client: "Lalazar Consultants",
    location: "Hangu",
    status: "Completed",
    duration: "Jan 2024 – Feb 2024",
    years: [2024, 2024],
    categories: [FLOOD],
    image: "floodChannel",
  },
  {
    id: 25,
    title: "Hydrology & Hydraulic Study, KUST Hangu Campus",
    client: "GSK Consulting Engineers",
    location: "Hangu",
    status: "Completed",
    duration: "Apr 2023 – May 2023",
    years: [2023, 2023],
    categories: [FLOOD],
    image: "riverHills",
  },
  {
    id: 26,
    title: "Hydrological Study and Flood Channel Design, Hangu Township",
    client: "KPHA",
    location: "Hangu",
    status: "Completed",
    duration: "Jan 2023 – Mar 2023",
    years: [2023, 2023],
    categories: [FLOOD],
    image: "culvert",
  },
  {
    id: 27,
    title:
      "Climate-Resilient Hydrological & Hydraulic Modelling for Bridges and Flood Protection",
    client: "GSK Consulting Engineers",
    location: "Districts of KP",
    status: "Completed",
    duration: "Jan 2021 – Dec 2021",
    years: [2021, 2021],
    categories: [FLOOD, INFRA],
    image: "riverBridge",
    subAssignments: [
      "Barsat Nullah suspension bridge, Gilgit (GLOF assessment)",
      "Storm drains, Bacha Khan University Charsadda",
      "KKK University Karak",
      "Makhan Colony Bridge, Haripur",
      "PHA Dherizardad flood protection",
      "Hospital building, Koli Palas Kohistan",
    ],
  },
  {
    id: 28,
    title: "Water and Sanitation Improvement Project, Municipal Services Programme Peshawar",
    client: "AiD Consultants",
    location: "KP",
    status: "Completed",
    duration: "Jan 2020 – Jun 2020",
    years: [2020, 2020],
    categories: [WSS],
    image: "treatmentWorks",
  },
  {
    id: 29,
    title: "Water Supply Design, Havelian and Molozai Housing Societies",
    client: "Engineering & Architectural Consultants (EAC)",
    location: "Havelian and Molozai",
    status: "Completed",
    duration: "May 2016 – Jun 2016",
    years: [2016, 2016],
    categories: [WSS],
    image: "waterTank",
  },
  {
    id: 30,
    title: "Design of 16 Water Supply and 26 Sanitation Schemes, PHED",
    client: "AiD Consultants",
    location: "Mardan and Swabi",
    status: "Completed",
    duration: "Feb 2016 – Apr 2016",
    years: [2016, 2016],
    categories: [WSS],
    image: "sewerPipes",
  },
  {
    id: 31,
    title: "Governor's House Water Supply Rehabilitation Design",
    client: "AiD Consultants",
    location: "Peshawar",
    status: "Completed",
    duration: "Mar 2015",
    years: [2015, 2015],
    categories: [WSS],
    image: "pipeline",
  },
  {
    id: 32,
    title: "Hydrological Studies and Mechanical Design Vetting, Balakot HPP (300 MW)",
    client: "MAES Pvt. Ltd.",
    location: "Balakot",
    status: "Completed",
    duration: "Jan 2012 – Jul 2012",
    years: [2012, 2012],
    categories: [HYDRO, FLOOD],
    image: "damRelease",
  },
  {
    id: 33,
    title: "Hydrological Studies and Mechanical Design Vetting, Naran HPP (188 MW)",
    client: "MAES",
    location: "Naran",
    status: "Completed",
    duration: "Jan 2012 – Jul 2012",
    years: [2012, 2012],
    categories: [HYDRO, FLOOD],
    image: "damSpillway",
  },
  {
    id: 34,
    title: "Hydrological Studies and Mechanical Design Vetting, Batakundi HPP",
    client: "MAES",
    location: "Batakundi",
    status: "Completed",
    duration: "Jan 2012 – Jul 2012",
    years: [2012, 2012],
    categories: [HYDRO, FLOOD],
    image: "riverDam",
  },
];

export const recentProjects = projects.slice(0, 6);

/** Every year covered by at least one project, newest first. */
export const projectYears = Array.from(
  new Set(
    projects.flatMap(({ years: [start, end] }) =>
      Array.from({ length: end - start + 1 }, (_, i) => start + i),
    ),
  ),
).sort((a, b) => b - a);
