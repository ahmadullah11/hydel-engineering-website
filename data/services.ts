import {
  Building2,
  CloudRain,
  Compass,
  Droplets,
  Factory,
  Map,
  Route,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ImageKey } from "./images";

export type Service = {
  /** Used for page anchors and the ?service= link to the contact form. */
  slug: string;
  title: string;
  description: string;
  /** Optional breakdown for services that cover several disciplines. */
  groups?: { label: string; items: string[] }[];
  icon: LucideIcon;
  image: ImageKey;
};

export const services: Service[] = [
  {
    slug: "climate-hydrology",
    title: "Climate-Inclusive Hydrological & Hydraulic Studies",
    description:
      "Climate projections and adaptation built into assessments for flood management, river training and water resources planning.",
    icon: CloudRain,
    image: "riverHills",
  },
  {
    slug: "water-supply-drainage",
    title: "Water Supply, Sewerage & Drainage Design",
    description:
      "Urban and rural systems, from feasibility and detailed design to implementation support.",
    icon: Droplets,
    image: "pipeline",
  },
  {
    slug: "treatment-plants",
    title: "Drinking Water & Wastewater Treatment Plants",
    description:
      "Conventional and advanced treatment tailored to local needs, regulations and environment.",
    icon: Factory,
    image: "treatmentPlant",
  },
  {
    slug: "master-planning",
    title: "Regional & Sectoral Master Planning",
    description:
      "Integrated plans linking infrastructure with growth, sustainability and community resilience.",
    icon: Map,
    image: "riverValley",
  },
  {
    slug: "roads-highways",
    title: "Roads & Highways Design",
    description: "Geometric design, pavement analysis, traffic studies and drainage.",
    icon: Route,
    image: "mountainRoad",
  },
  {
    slug: "dams-hydropower",
    title: "Dams & Hydropower Projects",
    description: "Planning, design and dry testing of dams and hydel power plants.",
    icon: Zap,
    image: "damSpillway",
  },
  {
    slug: "surveys-studies",
    title: "Surveys & Studies",
    description: "Eight types of field survey and seven types of study.",
    groups: [
      {
        label: "Surveys",
        items: [
          "Aerial",
          "Geological",
          "Geophysical",
          "Hydrological",
          "Hydrographic",
          "Soil",
          "Sub-soil",
          "Topographic",
        ],
      },
      {
        label: "Studies",
        items: [
          "Planning",
          "Feasibility",
          "Economic",
          "Tariff",
          "Technical",
          "Environmental",
          "Implementation",
        ],
      },
    ],
    icon: Compass,
    image: "survey",
  },
  {
    slug: "design-execution",
    title: "Project Design & Execution",
    description: "Design, costing and supervision, from first drawings to construction.",
    groups: [
      {
        label: "Design",
        items: [
          "Architectural",
          "Structural",
          "Urban",
          "Industrial",
          "Hydraulic",
          "Soil mechanics and foundations",
          "Design review",
        ],
      },
      {
        label: "Delivery",
        items: [
          "Quantity surveying",
          "Cost estimating",
          "Procurement",
          "Construction supervision",
          "Project management",
          "Advisory",
        ],
      },
    ],
    icon: Building2,
    image: "engineeringPlans",
  },
];
