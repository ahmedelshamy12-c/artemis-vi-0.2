/**
 * missionData.js
 * ---------------------------------------------------------------------------
 * Central, reusable data source for every piece of abandoned/inactive
 * human-made hardware shown on the map.
 *
 * ADD NEW EQUIPMENT HERE — the map, markers, filters, and search all read
 * from this single array, so no map component code needs to change.
 *
 * Field reference:
 *  id                 unique string id
 *  name               display name of the object
 *  planet             'Moon' | 'Mars'
 *  mission            parent mission name
 *  type               'Rover' | 'Lander' | 'Descent Stage' | 'Surface Equipment' | 'Orbiter (crashed)'
 *  latitude/longitude planetographic coordinates in decimal degrees
 *    NOTE: Mars longitudes are given East-positive (0-360), the IAU/NASA
 *    convention most commonly published for landing sites.
 *  arrivalDate        ISO date of landing/touchdown/deployment
 *  status              current operational status (all inactive/historic here)
 *  description         short mission + hardware summary
 *  image               NASA/JPL public-domain image URL (may be a placeholder
 *                       if a stable direct link is not guaranteed; the UI
 *                       degrades gracefully if the image fails to load)
 *  sourceUrl           official mission-agency or NASA archive reference
 *  coordinateAccuracy  'confirmed' (precisely located, e.g. via orbital imaging)
 *                       | 'approximate' (published landing-ellipse / best estimate)
 *  videoUrl            OPTIONAL per-object override. Every object's "Watch
 *                       the Mission" section points to the SAME single
 *                       channel by default (Astrum — see MissionVideo.jsx),
 *                       so the whole app has one consistent documentary
 *                       style throughout. Set videoUrl here only once
 *                       you've found and confirmed that channel's exact
 *                       episode for this object (a YouTube embed URL,
 *                       https://www.youtube.com/embed/VIDEO_ID) — until
 *                       then the UI links to a live, always-correct
 *                       in-channel search for this exact mission instead
 *                       of guessing/fabricating a specific video ID.
 * ---------------------------------------------------------------------------
 */

export const PLANETS = {
  MOON: 'Moon',
  MARS: 'Mars',
};

export const EQUIPMENT_TYPES = [
  'Rover',
  'Lander',
  'Descent Stage',
  'Surface Equipment',
];

export const missionData = [
  // ========================== MOON ==========================
  {
    id: 'apollo11-eagle',
    name: 'Apollo 11 Lunar Module "Eagle" (Descent Stage)',
    planet: PLANETS.MOON,
    mission: 'Apollo 11',
    type: 'Descent Stage',
    latitude: 0.67408,
    longitude: 23.47297,
    arrivalDate: '1969-07-20',
    status: 'Inactive — left on lunar surface',
    description:
      'The descent stage of the Lunar Module Eagle remains at Tranquility Base, the first site of human lunar landing. The ascent stage later departed with astronauts Neil Armstrong and Buzz Aldrin, leaving the descent stage as a permanent marker of the first crewed Moon landing.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Apollo%2011%20lunar%20module.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html',
    coordinateAccuracy: 'confirmed',
    videoUrl: 'https://www.youtube.com/embed/5tJGLoHTHtI', // Astrum — "The Truth About the First Moon Landing, Part 2"
  },
  {
    id: 'apollo12-intrepid',
    name: 'Apollo 12 Lunar Module "Intrepid" (Descent Stage)',
    planet: PLANETS.MOON,
    mission: 'Apollo 12',
    type: 'Descent Stage',
    latitude: -3.01239,
    longitude: -23.42157,
    arrivalDate: '1969-11-19',
    status: 'Inactive — left on lunar surface',
    description:
      'Intrepid landed in Oceanus Procellarum within walking distance of the uncrewed Surveyor 3 probe, allowing astronauts Pete Conrad and Alan Bean to retrieve Surveyor 3 parts for study back on Earth.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Surveyor%203-Apollo%2012.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo12info.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'surveyor-3',
    name: 'Surveyor 3 Lander',
    planet: PLANETS.MOON,
    mission: 'Surveyor 3',
    type: 'Lander',
    latitude: -3.01239,
    longitude: -23.42157,
    arrivalDate: '1967-04-20',
    status: 'Inactive — uncrewed robotic lander, visited by Apollo 12 crew',
    description:
      'An uncrewed robotic lander that tested soil mechanics and took images of the lunar surface ahead of crewed landings. Apollo 12 astronauts visited Surveyor 3 in 1969 and removed its camera and scoop for return to Earth.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Surveyor%203-Apollo%2012.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/surveyor.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'apollo14-antares',
    name: 'Apollo 14 Lunar Module "Antares" (Descent Stage)',
    planet: PLANETS.MOON,
    mission: 'Apollo 14',
    type: 'Descent Stage',
    latitude: -3.64544,
    longitude: -17.47139,
    arrivalDate: '1971-02-05',
    status: 'Inactive — left on lunar surface',
    description:
      'Antares landed in the Fra Mauro highlands, the intended destination of the aborted Apollo 13 mission. Alan Shepard and Edgar Mitchell used a hand-pulled equipment cart (MET) during their surface excursions.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/LEM-OnTheMoon-Hires.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo14info.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'apollo15-lrv',
    name: 'Apollo 15 Lunar Roving Vehicle (LRV-1)',
    planet: PLANETS.MOON,
    mission: 'Apollo 15',
    type: 'Rover',
    latitude: 26.13224,
    longitude: 3.63400,
    arrivalDate: '1971-07-31',
    status: 'Inactive — parked on lunar surface',
    description:
      'The first crewed lunar rover, driven by David Scott and James Irwin across Hadley–Apennine. The LRV was parked at its final "VIP site" so its camera could film the Lunar Module ascent, and it remains there today.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Apollo%2015%20Lunar%20Rover%20final%20resting%20place.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo15info.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'apollo16-orion',
    name: 'Apollo 16 Lunar Module "Orion" (Descent Stage)',
    planet: PLANETS.MOON,
    mission: 'Apollo 16',
    type: 'Descent Stage',
    latitude: -8.97341,
    longitude: 15.49859,
    arrivalDate: '1972-04-21',
    status: 'Inactive — left on lunar surface',
    description:
      'Orion landed in the Descartes highlands. Astronauts John Young and Charles Duke also left a Lunar Roving Vehicle (LRV-2) and an ALSEP science package at the site.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Apollo16LM.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo16info.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'apollo17-challenger',
    name: 'Apollo 17 Lunar Module "Challenger" (Descent Stage)',
    planet: PLANETS.MOON,
    mission: 'Apollo 17',
    type: 'Descent Stage',
    latitude: 20.19080,
    longitude: 30.77168,
    arrivalDate: '1972-12-11',
    status: 'Inactive — left on lunar surface',
    description:
      'The final crewed lunar landing of the Apollo program, at Taurus–Littrow. Eugene Cernan and geologist Harrison Schmitt also left LRV-3, which remains parked nearby with its seat cushions still visible in orbital imagery.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/AS17-134-20384%20(21492224000).jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo17info.html',
    coordinateAccuracy: 'confirmed',
  },

  // ========================== MARS ==========================
  {
    id: 'spirit-rover',
    name: 'Spirit Rover (MER-A)',
    planet: PLANETS.MARS,
    mission: 'Mars Exploration Rover — Spirit',
    type: 'Rover',
    latitude: -14.5684,
    longitude: 175.4726,
    arrivalDate: '2004-01-04',
    status: 'Inactive — lost communication May 2011, mission concluded 2011',
    description:
      'Spirit landed in Gusev Crater and explored for over six years — far beyond its 90-sol design life — before becoming stuck in soft soil (dubbed "Troy") in 2009. NASA ended efforts to contact it in 2011.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/1225_PIA02405-br2.jpg',
    sourceUrl: 'https://mars.nasa.gov/mer/mission/rover-status/spirit/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'opportunity-rover',
    name: 'Opportunity Rover (MER-B)',
    planet: PLANETS.MARS,
    mission: 'Mars Exploration Rover — Opportunity',
    type: 'Rover',
    latitude: -1.9462,
    longitude: 354.4734,
    arrivalDate: '2004-01-25',
    status: 'Inactive — lost contact in global dust storm, mission ended Feb 2019',
    description:
      'Opportunity operated for nearly 15 years, far outlasting its planned 90-sol mission, traversing over 45 km including Victoria and Endeavour craters. A planet-wide dust storm in June 2018 cut off its solar power and NASA declared the mission complete in February 2019. Its final position was near Perseverance Valley on the rim of Endeavour Crater.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/8559_PIA22171-16.jpg',
    sourceUrl: 'https://mars.nasa.gov/mer/mission/rover-status/opportunity/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'curiosity-rover',
    name: 'Curiosity Rover (Bradbury Landing)',
    planet: PLANETS.MARS,
    mission: 'Mars Science Laboratory — Curiosity',
    type: 'Rover',
    latitude: -4.5895,
    longitude: 137.4417,
    arrivalDate: '2012-08-06',
    status: 'Active — included for reference; landing site shown is historic touchdown location',
    description:
      'Curiosity landed in Gale Crater at a site named Bradbury Landing and continues to operate today, studying Mount Sharp\'s layered geology. The coordinates shown mark its 2012 touchdown point, not its current (moving) position.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/6453_PIA19808-1600x1200.jpg',
    sourceUrl: 'https://mars.nasa.gov/msl/mission/overview/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'perseverance-rover',
    name: 'Perseverance Rover (Octavia E. Butler Landing)',
    planet: PLANETS.MARS,
    mission: 'Mars 2020 — Perseverance',
    type: 'Rover',
    latitude: 18.4447,
    longitude: 77.4508,
    arrivalDate: '2021-02-18',
    status: 'Active — included for reference; landing site shown is historic touchdown location',
    description:
      'Perseverance touched down in Jezero Crater, an ancient river delta, at a site later named Octavia E. Butler Landing. It continues to explore and cache samples today. The coordinates shown mark its 2021 touchdown point, not its current (moving) position.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/8964_PIA24430-1600.jpg',
    sourceUrl: 'https://mars.nasa.gov/mars2020/mission/overview/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'viking1-lander',
    name: 'Viking 1 Lander',
    planet: PLANETS.MARS,
    mission: 'Viking 1',
    type: 'Lander',
    latitude: 22.697,
    longitude: 312.05,
    arrivalDate: '1976-07-20',
    status: 'Inactive — contact lost 1982',
    description:
      'The first spacecraft to successfully land on and operate on the Martian surface, touching down in Chryse Planitia. It conducted the first biological experiments searching for life on Mars and operated for over six years before contact was lost due to a faulty command.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/368_PIA00563.jpg',
    sourceUrl: 'https://science.nasa.gov/mission/viking-1/',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'viking2-lander',
    name: 'Viking 2 Lander',
    planet: PLANETS.MARS,
    mission: 'Viking 2',
    type: 'Lander',
    latitude: 47.97,
    longitude: 134.26,
    arrivalDate: '1976-09-03',
    status: 'Inactive — shut down 1980 after battery failure',
    description:
      'Viking 2 landed in Utopia Planitia and operated for over three years, returning images and soil analyses, before a battery failure ended the mission in 1980.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/369_PIA01532.jpg',
    sourceUrl: 'https://science.nasa.gov/mission/viking-2/',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'insight-lander',
    name: 'InSight Lander',
    planet: PLANETS.MARS,
    mission: 'InSight',
    type: 'Lander',
    latitude: 4.5024,
    longitude: 135.6234,
    arrivalDate: '2018-11-26',
    status: 'Inactive — mission ended December 2022 (dust-covered solar panels)',
    description:
      'InSight studied the deep interior of Mars using a seismometer and heat-flow probe from its landing site in Elysium Planitia. Thick dust accumulation on its solar panels eventually starved it of power, ending the mission in December 2022.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/8703_PIA22743-1600.jpg',
    sourceUrl: 'https://mars.nasa.gov/insight/mission/overview/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'mars-polar-lander',
    name: 'Mars Polar Lander (crash site)',
    planet: PLANETS.MARS,
    mission: 'Mars Polar Lander',
    type: 'Lander',
    latitude: -76.7,
    longitude: 195.0,
    arrivalDate: '1999-12-03',
    status: 'Lost — presumed crashed during descent',
    description:
      'Mars Polar Lander was intended to study the southern polar region but contact was lost during its descent. Later imaging by Mars Reconnaissance Orbiter identified probable crash debris near the south polar layered terrain. Coordinates are a best estimate based on later orbital searches.',
    image:
      'https://mars.nasa.gov/system/news_items/main_images/374_PIA01732.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1999-001A',
    coordinateAccuracy: 'approximate',
  },
  // ===== Added from team mission spreadsheet =====
  {
    id: 'luna-9',
    name: 'Luna 9 Lander',
    planet: PLANETS.MOON,
    mission: 'Luna 9',
    type: 'Lander',
    latitude: 7.08,
    longitude: -64.37,
    arrivalDate: '1966-02-03',
    status: 'Inactive — batteries depleted after transmitting panoramas',
    description:
      'Before 1966, scientists feared the Moon was covered in a deep ocean of quicksand-like dust that would swallow any spacecraft. Luna 9 shattered that fear by performing the first-ever soft landing on another world, unfolding its metallic petals to beam back the first ground-level view of the lunar surface — proving the ground was firm enough to support a spacecraft.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Luna%209%20Space%20Probe.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'surveyor-program',
    name: 'Surveyor Program Landers (1, 3, 5, 6, 7)',
    planet: PLANETS.MOON,
    mission: 'Surveyor Program',
    type: 'Lander',
    latitude: -2.474,
    longitude: -43.339,
    arrivalDate: '1966-06-02',
    status: 'Inactive — historical sites across several lunar maria',
    description:
      "These robotic scouts were the unsung pathfinders for Project Apollo, touching down quietly across lunar plains to test soil strength and extreme temperatures, verifying the lunar surface's bearing strength and paving a safe road for human boots. Marker shown at the Surveyor 1 site, the first of the series.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Surveyor%203-Apollo%2012.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/surveyor.html',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'alsep',
    name: 'ALSEP (Apollo Lunar Surface Experiments Package)',
    planet: PLANETS.MOON,
    mission: 'Apollo Program (11–17)',
    type: 'Surface Equipment',
    latitude: 26.1322,
    longitude: 3.6339,
    arrivalDate: '1969-07-20',
    status: 'Inactive — instruments powered down; retroreflectors still active',
    description:
      "Apollo astronauts left behind electronic 'ears and eyes' to monitor the Moon's pulse long after departure, recording moonquakes, solar wind, and heat flow, while their optical mirrors still bounce Earth laser beams today for hyper-precise Earth-Moon distance measurements. Marker shown at the Apollo 15 site, one of several ALSEP deployments.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apollo%2015%20Lunar%20Rover%20final%20resting%20place.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo.html',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'lunokhod-1',
    name: 'Lunokhod 1 Rover (Luna 17)',
    planet: PLANETS.MOON,
    mission: 'Luna 17',
    type: 'Rover',
    latitude: 38.2378,
    longitude: -35.0017,
    arrivalDate: '1970-11-17',
    status: 'Inactive — operations ended after 322 days; relocated by LRO imaging',
    description:
      'Looking like a wheeled bathtub, Lunokhod 1 was the first remote-controlled rover on another world, roaming for nearly a year and mapping lunar terrain and soil strength before disappearing from tracking until rediscovered decades later by the Lunar Reconnaissance Orbiter.',
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sinus%20Iridum%2C%20Chang'e%203%20%26%20Lunokhod%201%20landing%20sites.png",
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/lunarussr.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'lunokhod-2',
    name: 'Lunokhod 2 Rover (Luna 21)',
    planet: PLANETS.MOON,
    mission: 'Luna 21',
    type: 'Rover',
    latitude: 25.85,
    longitude: 30.45,
    arrivalDate: '1973-01-15',
    status: 'Inactive — overheated after lunar dust coated its radiator',
    description:
      "The ambitious sibling of Lunokhod 1 sprinted across 39 kilometers — an off-world distance record that stood for decades — analyzing lunar dust and magnetic anomalies until dust coating its radiator caused it to overheat.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lunokhod%202.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'change3-yutu',
    name: "Chang'e 3 Lander & Yutu Rover",
    planet: PLANETS.MOON,
    mission: "Chang'e 3",
    type: 'Rover',
    latitude: 44.1214,
    longitude: -19.5116,
    arrivalDate: '2013-12-14',
    status: 'Inactive — completed surface operations; verified on surface by LRO',
    description:
      "Ending a 37-year hiatus in soft lunar landings, China's Chang'e 3 delivered Yutu, which peered beneath the regolith using ground-penetrating radar to discover a completely new type of lunar basaltic rock.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sinus%20Iridum%2C%20Chang'e%203%20%26%20Lunokhod%201%20landing%20sites.png",
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'change4-yutu2',
    name: "Chang'e 4 Lander & Yutu-2 Rover",
    planet: PLANETS.MOON,
    mission: "Chang'e 4",
    type: 'Rover',
    latitude: -45.4446,
    longitude: 177.5991,
    arrivalDate: '2019-01-03',
    status: 'Active / stationary — lander; Yutu-2 rover still roving as of last update',
    description:
      "Venturing into the mysterious far side hemisphere facing away from Earth, Chang'e 4 and Yutu-2 relayed communications via the Queqiao satellite and uncovered minerals believed to originate from the Moon's deep mantle.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yutu-2%20%28cropped%29.jpg',
    sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'chandrayaan-3',
    name: 'Chandrayaan-3 Vikram Lander & Pragyan Rover',
    planet: PLANETS.MOON,
    mission: 'Chandrayaan-3',
    type: 'Lander',
    latitude: -69.3657,
    longitude: 32.3188,
    arrivalDate: '2023-08-23',
    status: 'Inactive — entered sleep mode after lunar day operations',
    description:
      "In a triumphant milestone for India, Vikram nailed a historic landing near the South Pole, deploying Pragyan to confirm the detection of sulfur and measure the South Pole's surface temperature profile before entering lunar night slumber.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chandrayaan-3%20Vikram%20lander%20image%20captured%20by%20Pragyan%20rover.jpg',
    sourceUrl: 'https://www.isro.gov.in/Chandrayaan3.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'slim',
    name: 'SLIM Lander',
    planet: PLANETS.MOON,
    mission: 'SLIM',
    type: 'Lander',
    latitude: -13.3,
    longitude: 25.2,
    arrivalDate: '2024-01-19',
    status: 'Inactive — powered down after enduring the harsh lunar night',
    description:
      "Nicknamed the 'Moon Sniper,' SLIM touched down within 10 meters of its exact target, demonstrating sub-10-meter pinpoint landing technology and proving future missions can safely land beside scientifically rich cliffs and craters.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/SLIM%20lander.jpg',
    sourceUrl: 'https://global.jaxa.jp/projects/sas/slim/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'odysseus-im1',
    name: 'Odysseus (IM-1) Lander',
    planet: PLANETS.MOON,
    mission: 'IM-1 Odysseus',
    type: 'Lander',
    latitude: -80.13,
    longitude: 1.44,
    arrivalDate: '2024-02-22',
    status: 'Inactive — went dark following battery shutdown',
    description:
      'Ushering in the commercial lunar era, Odysseus became the first privately built spacecraft to soft-land on the Moon, gathering crucial data on plume-surface interactions and radio astronomy near the lunar South Pole.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Odysseus%20lunar%20lander.jpg',
    sourceUrl: 'https://www.nasa.gov/news-release/nasa-tech-contributes-to-soft-moon-landing-agency-science-underway/',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'pathfinder-sojourner',
    name: 'Pathfinder Lander & Sojourner Rover',
    planet: PLANETS.MARS,
    mission: 'Mars Pathfinder',
    type: 'Rover',
    latitude: 19.33,
    longitude: 326.45,
    arrivalDate: '1997-07-04',
    status: 'Inactive — permanently parked since 1997',
    description:
      'Encased in giant airbags bouncing across Mars, Pathfinder deployed Sojourner — the first rover to ever drive on Mars — a microwave-sized explorer that inspected rounded pebbles shaped by ancient rushing rivers, proving the mobile rover concept.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sojourner%20and%20Barnacle%20Bill.jpg',
    sourceUrl: 'https://science.nasa.gov/mission/mars-pathfinder/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'phoenix',
    name: 'Phoenix Mars Lander',
    planet: PLANETS.MARS,
    mission: 'Phoenix',
    type: 'Lander',
    latitude: 68.22,
    longitude: 234.25,
    arrivalDate: '2008-05-25',
    status: 'Inactive — solar arrays crushed by winter CO2 ice',
    description:
      'Touching down in the Martian arctic, Phoenix used its robotic arm to trench into frozen ground, exposing bright white water ice just beneath the dust and detecting perchlorates in the soil, before winter ice crushed its solar arrays.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phoenix%20Lander%20from%20HiRISE.JPG',
    sourceUrl: 'https://science.nasa.gov/mission/mars-phoenix/',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'ingenuity',
    name: 'Ingenuity Helicopter',
    planet: PLANETS.MARS,
    mission: 'Mars 2020 (Ingenuity)',
    type: 'Surface Equipment',
    latitude: 18.4447,
    longitude: 77.4508,
    arrivalDate: '2021-02-18',
    status: 'Inactive — retired after rotor damage, January 2024',
    description:
      "The 'Wright Brothers' moment on Mars. Built for just 5 test flights, Ingenuity shattered every expectation by flying 72 times as an aerial scout, proving powered flight is possible in Mars's thin atmosphere, before rotor damage retired the first off-world aircraft.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mars%20helicopter%20on%20sol%2046.png',
    sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'zhurong-tianwen1',
    name: 'Zhurong Rover & Lander (Tianwen-1)',
    planet: PLANETS.MARS,
    mission: 'Tianwen-1',
    type: 'Rover',
    latitude: 25.066,
    longitude: 109.925,
    arrivalDate: '2021-05-15',
    status: 'Inactive — entered hibernation May 2022, never woke',
    description:
      "Making China the second nation to operate a rover on Mars, Zhurong traversed Utopia Planitia and uncovered hydrated minerals suggesting liquid water was active on Mars much more recently than scientists had expected.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zhurong%20%28rover%29%20selfie.jpg',
    sourceUrl: 'https://www.cnsa.gov.cn/n6758823/n6758838/c6812123/content.html',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'mars-3',
    name: 'Mars 3 Lander',
    planet: PLANETS.MARS,
    mission: 'Mars 3',
    type: 'Lander',
    latitude: -45,
    longitude: 202,
    arrivalDate: '1971-12-02',
    status: 'Failed — transmission stopped after 14.5 seconds on the surface',
    description:
      'Mars 3 became the first spacecraft in history to achieve a soft landing on the surface of Mars, touching down in the middle of a severe planet-wide dust storm and beaming back a ghostly image for just 14.5 seconds before falling silent.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mars%203.jpg',
    sourceUrl: 'https://www.nasa.gov/sites/default/files/atoms/files/beyond-earth-tagged.pdf',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'mars-6',
    name: 'Mars 6 Lander',
    planet: PLANETS.MARS,
    mission: 'Mars 6',
    type: 'Lander',
    latitude: -23.9,
    longitude: 340.6,
    arrivalDate: '1974-03-12',
    status: 'Failed — contact lost upon impact',
    description:
      'Mars 6 sacrificed itself to give scientists direct atmospheric pressure and temperature measurements during descent, transmitting entry data for 224 seconds until the exact millisecond it slammed into the terrain.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mars%206.jpg',
    sourceUrl: 'https://science.nasa.gov/wp-content/uploads/2023/09/DSC_monograph24.pdf',
    coordinateAccuracy: 'approximate',
  },
  {
    id: 'beagle-2',
    name: 'Beagle 2 Lander',
    planet: PLANETS.MARS,
    mission: 'Beagle 2',
    type: 'Lander',
    latitude: 11.53,
    longitude: 90.43,
    arrivalDate: '2003-12-25',
    status: 'Inactive — solar panels failed to fully unfurl, blocking its antenna',
    description:
      'A 12-year mystery was solved when orbital cameras spotted Beagle 2 intact on Mars — revealing it had landed safely, but a solar panel failed to unfurl, blocking its antenna and silencing the British-led lander forever.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beagle%202%20lander%20on%20Mars.jpg',
    sourceUrl: 'https://www.esa.int/Science_Exploration/Space_Science/Mars_Express_releases_Beagle_2',
    coordinateAccuracy: 'confirmed',
  },
  {
    id: 'schiaparelli',
    name: 'Schiaparelli EDM Lander',
    planet: PLANETS.MARS,
    mission: 'ExoMars 2016',
    type: 'Lander',
    latitude: -2.07,
    longitude: 353.79,
    arrivalDate: '2016-10-19',
    status: 'Crashed — impact crater and debris field imaged by HiRISE',
    description:
      'A sensor glitch tricked Schiaparelli into thinking it was near the ground, causing it to jettison its parachute too high and carve a fresh crater into the Martian plains — but it still returned critical calibration data for planetary parachutes and radar altimeters.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schiaparelli%20EDM%20lander.jpg',
    sourceUrl: 'https://exploration.esa.int/mars/47852-entry-descent-and-landing-demonstrator-module/',
    coordinateAccuracy: 'approximate',
  },

];

/**
 * Returns the unique list of mission names present in the data set,
 * optionally scoped to a single planet.
 */
export function getMissionList(planet) {
  const source = planet
    ? missionData.filter((obj) => obj.planet === planet)
    : missionData;
  return [...new Set(source.map((obj) => obj.mission))].sort();
}

/**
 * Returns the unique list of equipment types present in the data set,
 * optionally scoped to a single planet.
 */
export function getTypeList(planet) {
  const source = planet
    ? missionData.filter((obj) => obj.planet === planet)
    : missionData;
  return [...new Set(source.map((obj) => obj.type))].sort();
}
