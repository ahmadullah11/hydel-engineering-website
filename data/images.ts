/**
 * Every photo used on the site. To replace one, overwrite the file in
 * /public/images with the same name and update its alt text here.
 */
export const images = {
  heroDam: { src: "/images/field/dam-hd.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  survey: { src: "/images/field/resist-square.jpg", alt: "Field team carrying out an electrical resistivity survey" },
  bridge: { src: "/images/field/drone-square.jpg", alt: "Drone-based survey of a stream" },
  treatmentPlant: { src: "/images/field/hydro-square.jpg", alt: "Field team carrying out hydrological investigations" },
  pipeline: { src: "/images/field/kohat-middle.jpg", alt: "Concrete flood channel under construction in Kohat" },
  damSpillway: { src: "/images/field/dam-hd.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  riverValley: { src: "/images/field/hangu-left.jpg", alt: "Aerial view of the PHA Hangu township site" },
  mountainRoad: { src: "/images/field/hangu-right.jpg", alt: "Aerial view of the flood channel at PHA Hangu" },
  engineeringPlans: { src: "/images/field/consult-panel.jpg", alt: "Stakeholder consultation meeting and presentation" },

  riverHills: { src: "/images/field/dam-hd.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  waterTank: { src: "/images/field/pump-wide.jpg", alt: "Engineers checking pump test readings on site" },
  pipeTrench: { src: "/images/field/kohat-left.jpg", alt: "Lined channel under construction in Kohat" },
  stormPipes: { src: "/images/field/kohat-right.jpg", alt: "Construction scaffolding inside a concrete channel in Kohat" },
  irrigationCanal: { src: "/images/field/kohat-middle.jpg", alt: "Concrete flood channel under construction in Kohat" },
  floodChannel: { src: "/images/field/kohat-middle.jpg", alt: "Concrete flood channel under construction in Kohat" },
  riverBridge: { src: "/images/field/drone-wide.jpg", alt: "Drone-based survey of a stream" },
  boreholeRig: { src: "/images/field/borehole-panel.jpg", alt: "Borehole video logging and pump test work" },
  damRelease: { src: "/images/field/dam-hd.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  riverDam: { src: "/images/field/dam-hd.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  sewerPipes: { src: "/images/field/kohat-right.jpg", alt: "Construction scaffolding inside a concrete channel in Kohat" },
  treatmentWorks: { src: "/images/field/hydro-square.jpg", alt: "Field team carrying out hydrological investigations" },
  mountainStream: { src: "/images/field/drone-wide.jpg", alt: "Drone-based survey of a stream" },
  culvert: { src: "/images/field/kohat-middle.jpg", alt: "Concrete flood channel under construction in Kohat" },
  pipeRepair: { src: "/images/field/pump-wide.jpg", alt: "Engineers checking pump test readings on site" },

  galleryRainwaterDam: { src: "/images/field/dam-hd.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  galleryFloodChannelHangu: { src: "/images/field/hangu-right.jpg", alt: "Aerial view of the flood channel at PHA Hangu" },
  galleryFloodChannelKohat: { src: "/images/field/kohat-middle.jpg", alt: "Concrete flood channel under construction in Kohat" },
  galleryConsultations: { src: "/images/field/consult-panel.jpg", alt: "Stakeholder consultation meeting and presentation" },
  galleryDroneSurvey: { src: "/images/field/drone-wide.jpg", alt: "Drone-based survey of a stream" },
  galleryPumpTest: { src: "/images/field/pump-wide.jpg", alt: "Engineers checking pump test readings on site" },
  galleryResistivity: { src: "/images/field/resist-square.jpg", alt: "Field team carrying out an electrical resistivity survey" },
  galleryHydrology: { src: "/images/field/hydro-square.jpg", alt: "Field team carrying out hydrological investigations" },
} as const;

export type ImageKey = keyof typeof images;
