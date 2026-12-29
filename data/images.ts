/**
 * Every photo used on the site. To replace one, overwrite the file in
 * /public/images with the same name and update its alt text here.
 */
export const images = {
  heroDam: { src: "/images/field/dam.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  survey: { src: "/images/field/resist.jpg", alt: "Field team carrying out an electrical resistivity survey" },
  bridge: { src: "/images/field/drone.jpg", alt: "Drone-based survey of a stream" },
  treatmentPlant: { src: "/images/field/hydro.jpg", alt: "Field team carrying out hydrological investigations" },
  pipeline: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  damSpillway: { src: "/images/field/dam.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  riverValley: { src: "/images/field/hangu.jpg", alt: "Aerial views of the PHA Hangu township site and its flood channel" },
  mountainRoad: { src: "/images/field/hangu.jpg", alt: "Aerial views of the PHA Hangu township site and its flood channel" },
  engineeringPlans: { src: "/images/field/consult.jpg", alt: "Stakeholder consultation meetings and presentations" },

  riverHills: { src: "/images/field/dam.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  waterTank: { src: "/images/field/pump.jpg", alt: "Pump test equipment and readings on site" },
  pipeTrench: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  stormPipes: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  irrigationCanal: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  floodChannel: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  riverBridge: { src: "/images/field/drone.jpg", alt: "Drone-based survey of a stream" },
  boreholeRig: { src: "/images/field/borehole.jpg", alt: "Borehole video logging and pump test work" },
  damRelease: { src: "/images/field/dam.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  riverDam: { src: "/images/field/dam.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  sewerPipes: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  treatmentWorks: { src: "/images/field/hydro.jpg", alt: "Field team carrying out hydrological investigations" },
  mountainStream: { src: "/images/field/drone.jpg", alt: "Drone-based survey of a stream" },
  culvert: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  pipeRepair: { src: "/images/field/pump.jpg", alt: "Pump test equipment and readings on site" },

  galleryRainwaterDam: { src: "/images/field/dam.jpg", alt: "Rainwater harvesting dam reservoir below rocky hills in Karak" },
  galleryFloodChannelHangu: { src: "/images/field/hangu.jpg", alt: "Aerial views of the PHA Hangu township site and its flood channel" },
  galleryFloodChannelKohat: { src: "/images/field/kohat.jpg", alt: "Lined flood channel under construction in KDA Kohat" },
  galleryConsultations: { src: "/images/field/consult.jpg", alt: "Stakeholder consultation meetings and presentations" },
  galleryDroneSurvey: { src: "/images/field/drone.jpg", alt: "Drone-based survey of a stream" },
  galleryPumpTest: { src: "/images/field/pump.jpg", alt: "Pump test equipment and readings on site" },
  galleryResistivity: { src: "/images/field/resist.jpg", alt: "Field team carrying out an electrical resistivity survey" },
  galleryHydrology: { src: "/images/field/hydro.jpg", alt: "Field team carrying out hydrological investigations" },
} as const;

export type ImageKey = keyof typeof images;
