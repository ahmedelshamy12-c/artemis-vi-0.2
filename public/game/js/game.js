/**
 * game.js
 * Core game state: XP/level progression, discovery tracking, mission
 * completion, achievements, and localStorage save/load. UI (ui.js) reads
 * from and calls into this module but never touches localStorage directly.
 */
const SAVE_KEY = 'artemisvi-save-v1';

const XP_VALUES = {
  discover: 100,
  evidence: 25,
  challenge: 150,
  mission: 300,
  campaign: 500,
};

function defaultState() {
  return {
    playerName: '',
    avatar: '🧑‍🚀',
    difficulty: 'explorer', // 'explorer' | 'expert'
    xp: 0,
    level: 1,
    discovered: [],        // equipment ids
    completedMissions: [], // level ids
    unlockedCampaigns: ['moon'],
    achievements: [],      // achievement ids
    correctAnswers: 0,
    soundOn: true,
    createdAt: Date.now(),
  };
}

const Game = {
  state: null,

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      this.state = raw ? { ...defaultState(), ...JSON.parse(raw) } : null;
    } catch (e) {
      console.warn('Save data unreadable, starting fresh.', e);
      this.state = null;
    }
    return this.state;
  },

  hasSave() {
    return !!localStorage.getItem(SAVE_KEY);
  },

  newGame(playerName, avatar, difficulty) {
    this.state = defaultState();
    this.state.playerName = playerName || 'Explorer';
    this.state.avatar = avatar || '🧑‍🚀';
    this.state.difficulty = difficulty || 'explorer';
    this.save();
    return this.state;
  },

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Could not save progress.', e);
    }
  },

  reset() {
    localStorage.removeItem(SAVE_KEY);
    this.state = null;
  },

  addXP(amount) {
    this.state.xp += amount;
    const newLevel = levelForXP(this.state.xp);
    const leveledUp = newLevel > this.state.level;
    this.state.level = newLevel;
    this.checkAchievements();
    this.save();
    return { leveledUp, newLevel };
  },

  discoverEquipment(id) {
    if (!this.state.discovered.includes(id)) {
      this.state.discovered.push(id);
      this.addXP(XP_VALUES.discover);
    }
    this.save();
  },

  isDiscovered(id) {
    return this.state.discovered.includes(id);
  },

  recordQuizResult(correct) {
    if (correct) {
      this.state.correctAnswers = (this.state.correctAnswers || 0) + 1;
      this.addXP(XP_VALUES.challenge);
    }
    this.save();
  },

  completeMission(levelId) {
    if (this.state.completedMissions.includes(levelId)) return;
    this.state.completedMissions.push(levelId);
    this.addXP(XP_VALUES.mission);

    const level = LEVELS[levelId];
    if (level && level.badge) {
      this.addXP(XP_VALUES.campaign);
      // Unlock Mars campaign once the Moon campaign finishes.
      const campaign = CAMPAIGNS[level.campaign];
      Object.values(CAMPAIGNS).forEach((c) => {
        if (c.unlockRequirement === levelId && !this.state.unlockedCampaigns.includes(c.id)) {
          this.state.unlockedCampaigns.push(c.id);
        }
      });
    }
    this.checkAchievements();
    this.save();
  },

  isCampaignUnlocked(campaignId) {
    return this.state.unlockedCampaigns.includes(campaignId);
  },

  isMissionCompleted(levelId) {
    return this.state.completedMissions.includes(levelId);
  },

  isLocationAvailable(levelId) {
    // A level's locations are available once prior levels in the same
    // campaign are completed (simple linear gating).
    const level = LEVELS[levelId];
    const campaign = CAMPAIGNS[level.campaign];
    const idx = campaign.levels.indexOf(levelId);
    if (idx === 0) return this.isCampaignUnlocked(level.campaign);
    return this.isMissionCompleted(campaign.levels[idx - 1]);
  },

  checkAchievements() {
    Object.values(ACHIEVEMENTS).forEach((a) => {
      if (!this.state.achievements.includes(a.id) && a.check(this.state)) {
        this.state.achievements.push(a.id);
      }
    });
  },

  campaignProgress(campaignId) {
    const campaign = CAMPAIGNS[campaignId];
    const done = campaign.levels.filter((l) => this.isMissionCompleted(l)).length;
    return Math.round((done / campaign.levels.length) * 100);
  },
};
