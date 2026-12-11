/**
 * achievements.js
 * Badge definitions. `check(state)` returns true once the condition for
 * unlocking that badge is met, given the current game state.
 */
const ACHIEVEMENTS = {
  'lunar-explorer': {
    id: 'lunar-explorer',
    name: 'LUNAR EXPLORER',
    description: 'Complete the entire Lunar Legacy campaign.',
    check: (s) => s.completedMissions.includes('moon-3'),
  },
  'mars-pioneer': {
    id: 'mars-pioneer',
    name: 'MARS PIONEER',
    description: 'Complete the entire Red Planet Legacy campaign.',
    check: (s) => s.completedMissions.includes('mars-3'),
  },
  'master-discoverer': {
    id: 'master-discoverer',
    name: 'MASTER DISCOVERER',
    description: 'Discover every piece of equipment in the archive.',
    check: (s) => s.discovered.length >= EQUIPMENT_LIST.length,
  },
  'history-keeper': {
    id: 'history-keeper',
    name: 'HISTORY KEEPER',
    description: 'Answer 5 quiz questions correctly.',
    check: (s) => (s.correctAnswers || 0) >= 5,
  },
  'mission-specialist': {
    id: 'mission-specialist',
    name: 'MISSION SPECIALIST',
    description: 'Complete 4 missions.',
    check: (s) => s.completedMissions.length >= 4,
  },
  'artemis-legend': {
    id: 'artemis-legend',
    name: 'ARTEMIS LEGEND',
    description: 'Complete both campaigns and reach Level 8.',
    check: (s) => s.completedMissions.includes('moon-3') && s.completedMissions.includes('mars-3') && s.level >= 8,
  },
};

const LEVEL_TITLES = [
  'Rookie Explorer',
  'Space Scout',
  'Lunar Explorer',
  'Planetary Scientist',
  'Mission Specialist',
  'Space Pioneer',
  'Master Explorer',
  'Artemis Legend',
];

/** XP needed cumulatively to reach each level (index 0 = level 1 threshold). */
const LEVEL_THRESHOLDS = [0, 300, 700, 1200, 1800, 2500, 3300, 4200];

function levelForXP(xp) {
  let lvl = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) lvl = i + 1;
  }
  return Math.min(lvl, LEVEL_TITLES.length);
}
