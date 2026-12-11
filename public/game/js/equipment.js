/**
 * equipment.js
 * Real, historically verified equipment used by the game's discovery
 * system. Facts and dates mirror the main Artemis VI explorer's dataset
 * (src/data/missionData.js) — nothing here is invented. Where an exact
 * detail isn't publicly documented, it's omitted rather than guessed.
 */
const EQUIPMENT = {
  'apollo-lunar-module': {
    id: 'apollo-lunar-module',
    name: 'Apollo Lunar Module "Eagle"',
    destination: 'Moon',
    mission: 'Apollo 11',
    type: 'Descent Stage',
    launchDate: '1969-07-20',
    objective: 'Land the first humans on the Moon at Tranquility Base.',
    achievement: 'First crewed lunar landing in history.',
    status: 'Inactive — descent stage remains on the lunar surface.',
    historicalInfo:
      'The descent stage of Eagle remains at Tranquility Base. The ascent stage later departed with Armstrong and Aldrin, leaving the descent stage as a permanent marker of humanity\'s first steps on another world.',
    source: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html',
  },
  'apollo-lrv': {
    id: 'apollo-lrv',
    name: 'Apollo Lunar Roving Vehicle',
    destination: 'Moon',
    mission: 'Apollo 15',
    type: 'Rover',
    launchDate: '1971-07-31',
    objective: 'Extend astronaut range across the Hadley–Apennine region.',
    achievement: 'First crewed vehicle driven on another world.',
    status: 'Inactive — parked at its final "VIP site" on the lunar surface.',
    historicalInfo:
      'Driven by David Scott and James Irwin, the LRV was parked so its camera could film the Lunar Module\'s ascent. It remains there today, exactly where it was left.',
    source: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo15info.html',
  },
  'surveyor-3': {
    id: 'surveyor-3',
    name: 'Surveyor 3 Lander',
    destination: 'Moon',
    mission: 'Surveyor 3',
    type: 'Lander',
    launchDate: '1967-04-20',
    objective: 'Test lunar soil mechanics ahead of crewed landings.',
    achievement: 'Proved the lunar surface could safely support a spacecraft.',
    status: 'Inactive — visited by Apollo 12 astronauts in 1969.',
    historicalInfo:
      'Apollo 12 astronauts walked to Surveyor 3 and removed its camera and scoop to study the effects of two years of lunar exposure on spacecraft materials.',
    source: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/surveyor.html',
  },
  'sojourner-rover': {
    id: 'sojourner-rover',
    name: 'Sojourner Rover',
    destination: 'Mars',
    mission: 'Mars Pathfinder',
    type: 'Rover',
    launchDate: '1997-07-04',
    objective: 'Demonstrate that a mobile rover could operate on Mars.',
    achievement: 'First wheeled vehicle to ever drive on another planet.',
    status: 'Inactive — permanently parked since 1997.',
    historicalInfo:
      'Microwave-oven-sized and solar-powered, Sojourner inspected rounded pebbles shaped by ancient flowing water, proving the rover concept for every Mars mission since.',
    source: 'https://en.wikipedia.org/wiki/Mars_Pathfinder',
  },
  'spirit-rover': {
    id: 'spirit-rover',
    name: 'Spirit Rover (MER-A)',
    destination: 'Mars',
    mission: 'Mars Exploration Rover',
    type: 'Rover',
    launchDate: '2004-01-04',
    objective: 'Search Gusev Crater for evidence of past water activity.',
    achievement: 'Operated over 25 times longer than its 90-sol design life.',
    status: 'Inactive — lost communication in 2011 after becoming stuck in soft soil.',
    historicalInfo:
      'Spirit explored for more than six years before becoming trapped in a patch of soft soil nicknamed "Troy." NASA ended contact attempts in 2011.',
    source: 'https://mars.nasa.gov/mer/mission/rover-status/spirit/',
  },
  'opportunity-rover': {
    id: 'opportunity-rover',
    name: 'Opportunity Rover (MER-B)',
    destination: 'Mars',
    mission: 'Mars Exploration Rover',
    type: 'Rover',
    launchDate: '2004-01-25',
    objective: 'Investigate signs of ancient water in Meridiani Planum.',
    achievement: 'Drove over 45 km across the Martian surface — a record at the time.',
    status: 'Inactive — mission ended Feb 2019 after a global dust storm.',
    historicalInfo:
      'Opportunity operated for almost 15 years, far outlasting its planned 90-sol mission, before a planet-wide dust storm cut off its solar power for good.',
    source: 'https://mars.nasa.gov/mer/mission/rover-status/opportunity/',
  },
  'curiosity-rover': {
    id: 'curiosity-rover',
    name: 'Curiosity Rover',
    destination: 'Mars',
    mission: 'Mars Science Laboratory',
    type: 'Rover',
    launchDate: '2012-08-06',
    objective: "Study whether Gale Crater ever had conditions suitable for life.",
    achievement: 'Still operating today, climbing the layered slopes of Mount Sharp.',
    status: 'Active — included here for its historic landing, Bradbury Landing.',
    historicalInfo:
      'Curiosity landed using a first-of-its-kind "sky crane" maneuver and continues to operate on Mars today, far beyond its original mission.',
    source: 'https://mars.nasa.gov/msl/mission/overview/',
  },
  'perseverance-rover': {
    id: 'perseverance-rover',
    name: 'Perseverance Rover',
    destination: 'Mars',
    mission: 'Mars 2020',
    type: 'Rover',
    launchDate: '2021-02-18',
    objective: 'Search Jezero Crater for signs of ancient microbial life.',
    achievement: 'Collecting and caching samples for future return to Earth.',
    status: 'Active — included here for its historic landing, Octavia E. Butler Landing.',
    historicalInfo:
      'Perseverance touched down in an ancient river delta and carried the Ingenuity helicopter to Mars, continuing to explore and cache samples today.',
    source: 'https://mars.nasa.gov/mars2020/mission/overview/',
  },
  'ingenuity-helicopter': {
    id: 'ingenuity-helicopter',
    name: 'Ingenuity Helicopter',
    destination: 'Mars',
    mission: 'Mars 2020',
    type: 'Surface Equipment',
    launchDate: '2021-02-18',
    objective: 'Demonstrate powered flight in the thin Martian atmosphere.',
    achievement: 'Flew 72 times — built for just 5 test flights.',
    status: 'Inactive — retired after rotor damage in January 2024.',
    historicalInfo:
      'Humanity\'s first aircraft on another world, Ingenuity became an aerial scout for Perseverance before rotor damage ended its record-breaking mission.',
    source: 'https://en.wikipedia.org/wiki/Ingenuity_(helicopter)',
  },
};

const EQUIPMENT_LIST = Object.values(EQUIPMENT);
