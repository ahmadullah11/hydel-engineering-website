import { Building2, CloudSun, Droplets, Waves, Zap, type LucideIcon } from "lucide-react";
import type { ImageKey } from "./images";

export const company = {
  name: "Hydel Engineering Co.",
  shortName: "HEC",
  logoText: "HEC – Hydel Engineering Co.",
  foundedYear: 2012,
  description:
    "An engineering consultancy in Peshawar, Pakistan, working since 2012 in water, hydropower, infrastructure and climate change studies.",
  address: {
    street: "House No. 105, Sector H-3, Phase 2, Hayatabad",
    city: "Peshawar",
    country: "Pakistan",
    countryCode: "PK",
  },
  email: "info.hydelengineering@gmail.com",
  phones: [
    { label: "091 7252749", href: "tel:+92917252749", international: "+92-91-7252749" },
    { label: "0301-5555509", href: "tel:+923015555509", international: "+92-301-5555509" },
  ],
  mapQuery: "Sector H-3, Phase 2, Hayatabad, Peshawar, Pakistan",
} as const;

export const fullAddress = `${company.address.street}, ${company.address.city}, ${company.address.country}`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export const hero = {
  heading: "Climate-Resilient Engineering for Water, Energy and Infrastructure",
  subheading: "Engineering consultancy services from Peshawar, Pakistan, since 2012",
};

export type FocusArea = {
  title: string;
  summary: string;
  href: string;
  icon: LucideIcon;
};

export const focusAreas: FocusArea[] = [
  {
    title: "Water Resources",
    summary: "Hydrology, flood management, river training and water resources planning.",
    href: "/services#climate-hydrology",
    icon: Waves,
  },
  {
    title: "Hydropower",
    summary: "Planning, design, dry testing and rehabilitation of dams and hydel power plants.",
    href: "/services#dams-hydropower",
    icon: Zap,
  },
  {
    title: "Water Supply & Sanitation",
    summary: "Feasibility, detailed design and hydraulic modelling of urban and rural systems.",
    href: "/services#water-supply-drainage",
    icon: Droplets,
  },
  {
    title: "Infrastructure",
    summary: "Roads, highways, housing schemes, townships and industrial estates.",
    href: "/services#roads-highways",
    icon: Building2,
  },
  {
    title: "Climate Change Assessment",
    summary: "Climate projections, GCM modelling and climate-resilient engineering studies.",
    href: "/services#climate-hydrology",
    icon: CloudSun,
  },
];

export const stats = [
  { value: "2012", prefix: "Since", label: "Working from Peshawar" },
  { value: "30+", label: "Listed projects" },
  { value: "8", label: "Key experts" },
];

export const clients = [
  "UNDP",
  "World Bank",
  "PHED KP",
  "Provincial Housing Authority KP",
  "KPHA",
  "Custom House",
  "Dr. Qaisar Ali Associates",
  "Lalazar Consultants",
  "GSK Consulting Engineers",
  "Vista Engineering Consultants & Designers",
  "Planners Engineering Consultants (PEC)",
  "Engineering & Technical Associates (ETA)",
  "Engineering & Architectural Consultants (EAC)",
  "AiD Consultants",
  "MAES (Pakistan)",
];

export const introduction = {
  lead: "Hydel Engineering Co., headquartered in Peshawar, is a consultancy firm working since 2012 in water supply, sanitation and drainage design using modern tools and software.",
  body: [
    "Our work also covers climate change studies and climate-inclusive hydrological modelling, hydraulic analysis of major rivers and streams, hydrological studies, and mechanical design of hydraulic components for power stations and dams.",
    "The firm works with national and international consultants, public agencies and development authorities, and is committed to innovative, sustainable and climate-resilient infrastructure.",
  ],
};

export const urbanPortfolio = {
  text: "Detailed design and hydraulic modelling of water supply and sewerage/drainage systems for housing schemes, townships and industrial estates.",
  schemes: [
    { name: "Taj Residencia", place: "Islamabad" },
    { name: "PHA Mega City", place: "Nowshera" },
    { name: "PHA Jalozai Housing Scheme", place: "Nowshera" },
    { name: "Peshawar Industrial Estate Phase V", place: "Peshawar" },
    { name: "Hattar Industrial Estate", place: "Hattar, Haripur" },
    { name: "Sheikh Maltoon Town", place: "Mardan" },
    { name: "River Garden Housing Scheme", place: "Islamabad" },
  ],
  tools: ["WaterGEMS", "SewerGEMS", "StormCAD"],
};

export const hydropower = {
  text: "We assisted consortiums including MAES (Pakistan), ILF Beratende Ingenieure (Austria) and Barkeley Associates with hydrological studies, mechanical design vetting and software-aided turbine modelling.",
  stations: [
    { name: "Balakot", capacity: "300 MW" },
    { name: "Naran", capacity: "188 MW" },
    { name: "Batakundi", capacity: null },
  ],
};

export const climateChange = {
  paragraphs: [
    "We model precipitation and minimum/maximum temperature trends under SSP2-4.5 and SSP5-8.5 using Global Circulation Models.",
    "The results feed climate-inclusive hydrological studies for road and infrastructure projects.",
  ],
};

export type OrgBranch = { title: string } & (
  /** Parallel reporting chains: each role reports to the one above. */
  | { layout: "teams"; teams: string[][] }
  /** Roles that sit side by side under the branch head. */
  | { layout: "list"; roles: string[] }
);

export const organogram: { head: string; branches: OrgBranch[] } = {
  head: "Chairman",
  branches: [
    {
      title: "Chief Operating Officer (COO)",
      layout: "teams",
      teams: [
        ["Design Manager", "Principal Engineer", "Design Engineer", "Jr. Design Engineer"],
        ["Design Manager", "Principal Engineer", "Design Engineer", "Jr. Design Engineer"],
      ],
    },
    {
      title: "Director WATSAN (COO)",
      layout: "list",
      roles: ["General Manager Business Development Unit", "Design Engineer", "Design Engineer"],
    },
    {
      title: "General Manager Administration",
      layout: "list",
      roles: ["Chief Accounts Officer", "Jr. Accounts Officer", "Jr. Accounts Officer"],
    },
  ],
};

export const equipment = [
  { item: "Hyundai Pickup", quantity: 1 },
  { item: "Suzuki Pickup", quantity: 1 },
  { item: "Motor Cars", quantity: 3 },
  { item: "Safety boots", quantity: 12 },
  { item: "Work/nitrile gloves", quantity: 12 },
  { item: "Face masks", quantity: 50 },
  { item: "Safety helmets", quantity: 12 },
  { item: "Reflective vests", quantity: 12 },
];

export const registrations = [
  {
    name: "FBR",
    fullName: "Federal Board of Revenue",
    logo: "/images/registrations/fbr.png",
    width: 1064,
    height: 148,
  },
  {
    name: "KPPRA",
    fullName: "Khyber Pakhtunkhwa Public Procurement Regulatory Authority",
    logo: "/images/registrations/kppra.png",
    width: 624,
    height: 138,
  },
  {
    name: "PEC",
    fullName: "Pakistan Engineering Council",
    logo: "/images/registrations/pec.png",
    width: 506,
    height: 536,
  },
] as const;

/**
 * The photos shipped with the site are stock placeholders. Each `placeholder: true`
 * shows a "Placeholder photo" tag on that image; set it to false once you have
 * replaced the file with a real one.
 */
export type GalleryItem = { title: string; image: ImageKey; placeholder: boolean };

export const fieldWork: GalleryItem[] = [
  { title: "Rainwater harvesting dam study, Karak", image: "galleryRainwaterDam", placeholder: false },
  { title: "Flood channel design, PHA Hangu", image: "galleryFloodChannelHangu", placeholder: false },
  { title: "Flood channel, KDA Kohat", image: "galleryFloodChannelKohat", placeholder: false },
  { title: "Stakeholder consultations", image: "galleryConsultations", placeholder: false },
  { title: "Drone-based stream survey", image: "galleryDroneSurvey", placeholder: false },
  { title: "Pump test", image: "galleryPumpTest", placeholder: false },
  { title: "Electrical resistivity survey", image: "galleryResistivity", placeholder: false },
  { title: "Hydrological investigations", image: "galleryHydrology", placeholder: false },
];
