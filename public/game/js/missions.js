/**
 * missions.js
 * Campaign structure: 2 campaigns (Moon, Mars), 3 levels each. Each level
 * has discovery locations tied to real equipment (see equipment.js) and one
 * quiz challenge. Quiz facts are drawn from the same verified sources.
 */
const CAMPAIGNS = {
  moon: {
    id: 'moon',
    title: 'THE LUNAR LEGACY',
    destination: 'Moon',
    description: 'Retrace humanity\'s first steps on another world.',
    unlockRequirement: null,
    levels: ['moon-1', 'moon-2', 'moon-3'],
  },
  mars: {
    id: 'mars',
    title: 'THE RED PLANET LEGACY',
    destination: 'Mars',
    description: 'Follow the rovers that redefined what a robot could do.',
    unlockRequirement: 'moon-3',
    levels: ['mars-1', 'mars-2', 'mars-3'],
  },
};

const LEVELS = {
  'moon-1': {
    id: 'moon-1',
    campaign: 'moon',
    name: 'SILENT LANDING',
    briefing: 'Explorer, we\'ve detected the remains of the first crewed lunar landing. Approach and begin scanning.',
    locations: ['apollo-lunar-module'],
    quizId: 'q-moon-1',
    xpReward: 300,
  },
  'moon-2': {
    id: 'moon-2',
    campaign: 'moon',
    name: 'FORGOTTEN FOOTPRINTS',
    briefing: 'Two more signals detected. A robotic scout and a wheeled vehicle — both left exactly where their missions ended.',
    locations: ['surveyor-3', 'apollo-lrv'],
    quizId: 'q-moon-2',
    xpReward: 300,
  },
  'moon-3': {
    id: 'moon-3',
    campaign: 'moon',
    name: 'THE LUNAR LEGACY',
    briefing: 'Final lunar sweep. Confirm everything we\'ve catalogued and complete the archive.',
    locations: ['apollo-lunar-module', 'apollo-lrv', 'surveyor-3'],
    quizId: 'q-moon-3',
    xpReward: 500,
    badge: 'LUNAR EXPLORER',
  },
  'mars-1': {
    id: 'mars-1',
    campaign: 'mars',
    name: 'RED PLANET ARRIVAL',
    briefing: 'We\'ve reached Mars. The first wheeled vehicle ever driven on another planet should be nearby.',
    locations: ['sojourner-rover'],
    quizId: 'q-mars-1',
    xpReward: 300,
  },
  'mars-2': {
    id: 'mars-2',
    campaign: 'mars',
    name: 'THE LOST EXPLORER',
    briefing: 'Two long-silent rovers are out there. Find out how far they traveled before falling silent.',
    locations: ['spirit-rover', 'opportunity-rover'],
    quizId: 'q-mars-2',
    xpReward: 300,
  },
  'mars-3': {
    id: 'mars-3',
    campaign: 'mars',
    name: 'ECHOES IN THE DUST',
    briefing: 'Final sweep: the active rovers, and the first aircraft to ever fly on another world.',
    locations: ['curiosity-rover', 'perseverance-rover', 'ingenuity-helicopter'],
    quizId: 'q-mars-3',
    xpReward: 500,
    badge: 'MARS PIONEER',
  },
};

const QUIZZES = {
  'q-moon-1': {
    question: 'What is the name of the site where Apollo 11 landed?',
    answers: ['Tranquility Base', 'Hadley–Apennine', 'Fra Mauro', 'Taurus–Littrow'],
    correct: 0,
    explanation: 'Apollo 11 landed at Tranquility Base on July 20, 1969 — the first crewed landing site on the Moon.',
  },
  'q-moon-2': {
    question: 'Why did Apollo 12 land so close to Surveyor 3?',
    answers: [
      'To test a new engine',
      'So astronauts could retrieve parts of it for study',
      'By pure coincidence',
      'To refuel it',
    ],
    correct: 1,
    explanation: 'Apollo 12 deliberately targeted a precision landing near Surveyor 3 so its crew could remove parts and study the effects of two years of lunar exposure.',
  },
  'q-moon-3': {
    question: 'What was special about the Apollo Lunar Roving Vehicle?',
    answers: [
      'It was remote-controlled from Earth',
      'It was the first crewed vehicle driven on another world',
      'It could fly short distances',
      'It was solar powered',
    ],
    correct: 1,
    explanation: 'The LRV, first used on Apollo 15, was the first vehicle ever driven by humans on a world other than Earth.',
  },
  'q-mars-1': {
    question: 'What record did Sojourner set?',
    answers: [
      'First object on Mars',
      'First wheeled vehicle to drive on another planet',
      'Longest-operating Mars mission',
      'First Mars sample return',
    ],
    correct: 1,
    explanation: 'Sojourner, delivered by Mars Pathfinder in 1997, was the first wheeled rover to ever operate on another planet.',
  },
  'q-mars-2': {
    question: 'Both Spirit and Opportunity were designed to last how long?',
    answers: ['90 sols (Martian days)', '1 year', '10 years', '1 sol'],
    correct: 0,
    explanation: 'Both rovers had a planned 90-sol mission — Spirit lasted over 6 years, and Opportunity operated for almost 15.',
  },
  'q-mars-3': {
    question: 'What made Ingenuity historic?',
    answers: [
      'It was the fastest rover',
      'It was the first aircraft to achieve powered flight on another world',
      'It discovered water on Mars',
      'It carried the first humans to Mars',
    ],
    correct: 1,
    explanation: 'Ingenuity was the first powered aircraft to fly on another planet, completing 72 flights after being built for just 5.',
  },
};
