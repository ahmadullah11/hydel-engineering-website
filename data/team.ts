export type TeamMember = {
  /** Photo file name: /public/images/team/<slug>.jpg. Initials show if it is missing. */
  slug: string;
  name: string;
  initials: string;
  roles: string[];
  /** One line shown on the card. */
  summary: string;
  profile: string[];
  education?: string[];
  tools?: string[];
};

export const team: TeamMember[] = [
  {
    slug: "karamat-ali",
    name: "Syed Karamat Ali",
    initials: "KA",
    roles: ["Chairman", "Chief Mechanical Engineer", "Hydropower Rehabilitation Expert"],
    summary: "Over 35 years in hydropower maintenance, design and rehabilitation.",
    profile: [
      "Over 35 years in maintenance, design and rehabilitation of hydropower facilities.",
      "Former Chief Engineer (Hydel-North), WAPDA. Led the Warsak, Dargai and Chitral stations.",
      "Project Director of the 22 MW Jabban Rehabilitation Project.",
    ],
  },
  {
    slug: "shujaat-ali-shah",
    name: "Dr. Syed Shujaat Ali Shah",
    initials: "SS",
    roles: ["Principal Hydrologist & Water Supply Specialist"],
    summary: "Over 10 years, including ADB and World Bank projects.",
    profile: [
      "Over 10 years of experience.",
      "Design Manager and Deputy Team Leader on ADB and World Bank projects.",
    ],
    education: [
      "PhD Urban & Regional Planning",
      "MSc Water Resources & Irrigation",
      "BSc Civil Engineering",
    ],
    tools: [
      "HEC-RAS",
      "HEC-HMS",
      "EPANET",
      "WaterGEMS",
      "SewerGEMS",
      "StormCAD",
      "PCSWMM",
      "MODFLOW",
      "ArcGIS",
    ],
  },
  {
    slug: "ghulam-dastagir",
    name: "Engr. Ghulam Dastagir",
    initials: "GD",
    roles: ["Urban Infrastructure & Drainage Design Engineer"],
    summary: "BRT Peshawar, sanitation schemes, housing and industrial estates.",
    profile: ["BRT Peshawar (ADB), USAID sanitation schemes, housing and industrial estates."],
    education: ["M.Sc. Urban Infrastructure Engineering, UET Peshawar"],
  },
  {
    slug: "khawar-riaz",
    name: "Engr. Khawar Riaz",
    initials: "KR",
    roles: ["Disaster Management Specialist & Hydrologist"],
    summary: "Over 12 years and more than 50 water infrastructure projects.",
    profile: [
      "Over 12 years of experience.",
      "Flood risk and climate resilience work in Pakistan, UAE, Saudi Arabia and USA.",
      "Over 50 water infrastructure projects.",
    ],
    education: ["MS Civil Engineering, University of Utah"],
  },
  {
    slug: "naqib-ullah",
    name: "Engr. Naqib Ullah",
    initials: "NU",
    roles: ["Hydraulic & Structural Engineer"],
    summary: "Over 12 years, with hydropower projects from micro hydel to 40.8 MW.",
    profile: [
      "Over 12 years of experience.",
      "Koto HPP (40.8 MW) and Chapri Char Khel HPP (13.5 MW).",
      "39 canal-based mini/micro hydel projects.",
    ],
    education: ["MSc Structural Engineering", "BSc Civil"],
    tools: ["SAP2000", "ETABS", "SAFE", "CADAM"],
  },
  {
    slug: "ali-hasnain-shah",
    name: "Syed Ali Hasnain Shah",
    initials: "AH",
    roles: ["Financial Analyst & Institutional Development Expert"],
    summary: "Due diligence, tariff reviews and business planning for water companies.",
    profile: [
      "Financial due diligence, tariff reviews and business planning for Water and Sanitation Services Companies under KPCIP.",
    ],
    education: ["ACA", "MSc Economics"],
  },
  {
    slug: "abdul-bais",
    name: "Abdul Bais",
    initials: "AB",
    roles: ["Strategic Finance Consultant & Policy Advisor"],
    summary: "Over a decade in finance in Pakistan and Saudi Arabia.",
    profile: [
      "Over a decade in Pakistan and Saudi Arabia.",
      "Previously KPMG, BDO and Bakertilly JFC.",
      "Policy, risk management, IFRS and sustainable finance.",
    ],
    education: ["ACA"],
  },
  {
    slug: "fahad-ahmed",
    name: "Dr. Fahad Ahmed",
    initials: "FA",
    roles: ["Hydrologist, Water Modeller & Researcher"],
    summary: "Urban flood management and nature-based solutions.",
    profile: ["Urban flood management and nature-based solutions."],
    education: ["PhD Water Engineering and Management, AIT Thailand"],
    tools: ["HEC-RAS", "HEC-HMS", "MODFLOW", "MIKE11", "GIS"],
  },
];
