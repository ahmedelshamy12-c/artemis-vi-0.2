/**
 * ui.js
 * All DOM rendering and screen navigation. Reads/writes game state only
 * through the Game object (game.js) — never touches localStorage directly.
 */
const app = document.getElementById('app');

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  });
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (c == null) return;
    node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return node;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function notify(text) {
  const n = el('div', { class: 'notif' }, text);
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3000);
}

function openModal(contentNode, extraClass) {
  closeModal();
  const backdrop = el('div', { class: 'modal-backdrop', id: 'active-modal' });
  const box = el('div', { class: `glass modal-box ${extraClass || ''}` });
  box.appendChild(el('button', { class: 'modal-close', onClick: closeModal }, '✕'));
  box.appendChild(contentNode);
  backdrop.appendChild(box);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
  document.body.appendChild(backdrop);
}
function closeModal() {
  const m = document.getElementById('active-modal');
  if (m) m.remove();
}

/* ============================= INTRO ============================= */
function renderIntro() {
  const screen = document.getElementById('screen-intro');
  screen.innerHTML = '';
  screen.appendChild(el('div', { class: 'planet-reveal' }));
  screen.appendChild(el('div', { class: 'craft' }, '🛰️'));
  const inner = el('div', { class: 'screen-inner', style: 'margin-top:120px;' });
  inner.appendChild(el('h1', { class: 'intro-title' }, 'ARTEMIS VI'));
  inner.appendChild(el('p', { class: 'intro-sub font-hud' }, 'THE LOST LEGACY'));
  inner.appendChild(el('p', { class: 'intro-line' },
    'Humanity explored the stars. But some of its greatest discoveries were left behind. Your mission is to find them.'));

  const row = el('div', { class: 'btn-row' });
  row.appendChild(el('button', {
    class: 'btn btn-primary',
    onClick: () => (Game.hasSave() ? startProfileOrContinue(true) : renderProfileSetup()),
  }, Game.hasSave() ? 'CONTINUE MISSION' : 'START EXPLORATION'));
  if (Game.hasSave()) {
    row.appendChild(el('button', { class: 'btn btn-ghost', onClick: renderProfileSetup }, 'NEW EXPLORER'));
  }
  row.appendChild(el('button', { class: 'btn btn-ghost', onClick: renderHowToPlay }, 'HOW TO PLAY'));
  inner.appendChild(row);
  screen.appendChild(inner);
  showScreen('screen-intro');
}

function startProfileOrContinue() {
  Game.load();
  renderMainMenu();
}

function renderHowToPlay() {
  const box = el('div', {}, [
    el('h2', { class: 'gold', style: 'margin-bottom:16px;' }, 'HOW TO PLAY'),
    el('p', { class: 'muted', style: 'line-height:1.6;' },
      'Choose a world, explore its surface map, and click on available locations to scan real abandoned spacecraft and equipment. Each discovery awards XP and joins your Collection. Complete a quiz after each mission to test what you learned. Finish all levels in a campaign to earn its badge.'),
  ]);
  openModal(box);
}

/* ========================= PROFILE SETUP ========================= */
function renderProfileSetup() {
  const screen = document.getElementById('screen-intro');
  screen.innerHTML = '';
  const inner = el('div', { class: 'screen-inner glass', style: 'padding:40px; max-width:480px;' });
  inner.appendChild(el('h2', { class: 'font-hud cyan' }, 'NEW EXPLORER'));

  const nameInput = el('input', {
    type: 'text', placeholder: 'Explorer name', maxlength: '20',
    style: 'width:100%; padding:12px; border-radius:8px; border:1px solid var(--border); background:rgba(255,255,255,0.05); color:#fff; font-size:16px; font-family:inherit;',
  });

  const avatars = ['🧑‍🚀', '👩‍🚀', '👨‍🚀', '🤖'];
  let selectedAvatar = avatars[0];
  const avatarRow = el('div', { class: 'btn-row' });
  avatars.forEach((a) => {
    const b = el('button', { class: 'btn', style: 'font-size:22px;', onClick: () => {
      selectedAvatar = a;
      avatarRow.querySelectorAll('button').forEach((x) => x.style.borderColor = 'var(--border)');
      b.style.borderColor = 'var(--gold)';
    } }, a);
    avatarRow.appendChild(b);
  });

  let difficulty = 'explorer';
  const diffRow = el('div', { class: 'btn-row' });
  const explorerBtn = el('button', { class: 'btn btn-primary', onClick: () => {
    difficulty = 'explorer'; explorerBtn.classList.add('btn-primary'); expertBtn.classList.remove('btn-primary');
  } }, 'EXPLORER MODE');
  const expertBtn = el('button', { class: 'btn btn-ghost', onClick: () => {
    difficulty = 'expert'; expertBtn.classList.add('btn-primary'); explorerBtn.classList.remove('btn-primary');
  } }, 'EXPERT MODE');
  diffRow.appendChild(explorerBtn); diffRow.appendChild(expertBtn);

  inner.appendChild(el('p', { class: 'muted' }, 'Choose your avatar'));
  inner.appendChild(avatarRow);
  inner.appendChild(el('p', { class: 'muted' }, 'Difficulty'));
  inner.appendChild(diffRow);
  inner.appendChild(el('p', { class: 'muted' }, 'Your name'));
  inner.appendChild(nameInput);

  inner.appendChild(el('button', {
    class: 'btn btn-gold', style: 'margin-top:10px;',
    onClick: () => {
      Game.newGame(nameInput.value, selectedAvatar, difficulty);
      renderMainMenu();
    },
  }, 'BEGIN YOUR MISSION'));

  screen.innerHTML = '';
  screen.appendChild(inner);
  showScreen('screen-intro');
}

/* ============================ MAIN MENU ============================ */
function renderMainMenu() {
  const s = Game.state;
  const screen = document.getElementById('screen-menu');
  screen.innerHTML = '';
  const inner = el('div', { class: 'screen-inner' });

  const header = el('div', { class: 'glass flex-between', style: 'width:100%; padding:20px 28px;' });
  header.appendChild(el('div', {}, [
    el('div', { class: 'font-hud', style: 'font-size:20px;' }, `${s.avatar} ${s.playerName}`),
    el('div', { class: 'muted', style: 'font-size:13px;' }, `Level ${s.level} — ${LEVEL_TITLES[s.level - 1]}`),
  ]));
  const xpWrap = el('div', { style: 'width:220px;' });
  xpWrap.appendChild(el('div', { class: 'xp-bar-track' }, el('div', { class: 'xp-bar-fill', style: `width:${Math.min(100, (s.xp % 700) / 7)}%` })));
  xpWrap.appendChild(el('div', { class: 'muted', style: 'font-size:11px; text-align:right; margin-top:4px;' }, `${s.xp} XP`));
  header.appendChild(xpWrap);
  inner.appendChild(header);

  const stats = el('div', { class: 'grid grid-3', style: 'width:100%;' });
  stats.appendChild(statCard('🔭', s.discovered.length, 'Discoveries'));
  stats.appendChild(statCard('🏁', s.completedMissions.length, 'Missions Completed'));
  stats.appendChild(statCard('🏅', s.achievements.length, 'Badges Earned'));
  inner.appendChild(stats);

  const menuGrid = el('div', { class: 'grid grid-3', style: 'width:100%;' });
  menuGrid.appendChild(menuCard('🌕', 'MOON CAMPAIGN', 'The Lunar Legacy', () => renderExplorationMap('moon')));
  menuGrid.appendChild(menuCard('🔴', 'MARS CAMPAIGN', Game.isCampaignUnlocked('mars') ? 'The Red Planet Legacy' : 'Locked — finish the Moon', () => renderExplorationMap('mars')));
  menuGrid.appendChild(menuCard('🗂️', 'MY COLLECTION', `${s.discovered.length}/${EQUIPMENT_LIST.length} catalogued`, renderCollection));
  menuGrid.appendChild(menuCard('🏆', 'ACHIEVEMENTS', `${s.achievements.length}/${Object.keys(ACHIEVEMENTS).length} unlocked`, renderAchievements));
  menuGrid.appendChild(menuCard('⚙️', 'SETTINGS', 'Difficulty, sound, reset', renderSettings));
  menuGrid.appendChild(menuCard('🚪', 'EXIT TO APP', 'Return to Artemis VI', () => { window.location.href = '/'; }));
  inner.appendChild(menuGrid);

  screen.appendChild(inner);
  showScreen('screen-menu');
}

function statCard(icon, value, label) {
  return el('div', { class: 'card text-center' }, [
    el('div', { style: 'font-size:28px;' }, icon),
    el('div', { class: 'font-hud gold', style: 'font-size:26px;' }, String(value)),
    el('div', { class: 'muted', style: 'font-size:12px;' }, label),
  ]);
}

function menuCard(icon, title, sub, onClick) {
  const c = el('div', { class: 'card', style: 'cursor:pointer;', onClick }, [
    el('div', { style: 'font-size:30px;' }, icon),
    el('div', { class: 'font-hud', style: 'font-size:15px; margin-top:8px;' }, title),
    el('div', { class: 'muted', style: 'font-size:12px; margin-top:4px;' }, sub),
  ]);
  return c;
}

/* ========================= DESTINATION MAP ========================= */
function renderExplorationMap(campaignId) {
  if (!Game.isCampaignUnlocked(campaignId)) {
    notify('🔒 Complete the Moon campaign first.');
    return;
  }
  const campaign = CAMPAIGNS[campaignId];
  const screen = document.getElementById('screen-map');
  screen.innerHTML = '';
  const inner = el('div', { class: 'screen-inner' });

  inner.appendChild(el('div', { class: 'flex-between', style: 'width:100%;' }, [
    el('button', { class: 'btn btn-ghost', onClick: renderMainMenu }, '← MENU'),
    el('div', { class: 'text-center' }, [
      el('div', { class: 'font-hud', style: `font-size:22px; color:${campaignId === 'moon' ? 'var(--electric)' : 'var(--mars)'};` }, campaign.title),
      el('div', { class: 'muted', style: 'font-size:12px;' }, `${Game.campaignProgress(campaignId)}% complete`),
    ]),
    el('div', { style: 'width:90px;' }),
  ]));

  const nodesRow = el('div', { class: 'glass', style: 'width:100%; padding:40px; display:flex; justify-content:center; gap:48px; flex-wrap:wrap; margin-top:10px;' });
  campaign.levels.forEach((levelId, i) => {
    const level = LEVELS[levelId];
    const completed = Game.isMissionCompleted(levelId);
    const available = Game.isLocationAvailable(levelId);
    const state = completed ? 'completed' : available ? 'available' : 'locked';
    const node = el('div', { style: 'display:flex; flex-direction:column; align-items:center; gap:10px;' }, [
      el('div', {
        class: `map-node ${state}`,
        onClick: () => { if (state !== 'locked') openLevelBriefing(levelId); },
      }, completed ? '✅' : state === 'locked' ? '🔒' : '📡'),
      el('div', { class: 'font-hud', style: 'font-size:12px; text-align:center; max-width:110px;' }, `L${i + 1}: ${level.name}`),
    ]);
    nodesRow.appendChild(node);
  });
  inner.appendChild(nodesRow);
  screen.appendChild(inner);
  showScreen('screen-map');
}

function openLevelBriefing(levelId) {
  const level = LEVELS[levelId];
  const completed = Game.isMissionCompleted(levelId);
  const box = el('div', {}, [
    el('div', { class: 'gold font-hud', style: 'font-size:12px; letter-spacing:0.2em;' }, 'MISSION CONTROL'),
    el('h2', { style: 'margin:10px 0;' }, level.name),
    el('p', { class: 'muted', style: 'line-height:1.6;' }, level.briefing),
    el('p', { class: 'cyan', style: 'font-size:13px;' }, `Locations to scan: ${level.locations.length} · Reward: ${level.xpReward} XP${level.badge ? ' + ' + level.badge + ' badge' : ''}`),
    el('button', {
      class: 'btn btn-primary', style: 'margin-top:14px;',
      onClick: () => { closeModal(); startLevelExploration(levelId); },
    }, completed ? 'REPLAY LOCATIONS' : 'START EXPLORATION'),
  ]);
  openModal(box);
}

function startLevelExploration(levelId) {
  const level = LEVELS[levelId];
  let idx = 0;
  const next = () => {
    if (idx >= level.locations.length) {
      finishLevel(levelId);
      return;
    }
    openDiscovery(level.locations[idx], () => { idx++; next(); });
  };
  next();
}

/* =========================== DISCOVERY =========================== */
function openDiscovery(equipmentId, onDone) {
  const eq = EQUIPMENT[equipmentId];
  const already = Game.isDiscovered(equipmentId);

  const scanBox = el('div', { class: 'text-center' }, [
    el('div', { class: 'gold font-hud', style: 'font-size:12px; letter-spacing:0.2em; margin-bottom:20px;' }, 'SCANNING SIGNAL'),
    el('div', { class: 'scan-ring' }),
    el('p', { class: 'muted', style: 'margin-top:20px;' }, 'Analyzing historical data…'),
  ]);
  openModal(scanBox);

  setTimeout(() => {
    Game.discoverEquipment(equipmentId);
    const resultBox = el('div', {}, [
      el('div', { class: 'gold font-hud', style: 'font-size:12px; letter-spacing:0.2em;' }, already ? 'ARCHIVE RECORD' : 'EQUIPMENT DISCOVERED'),
      el('h2', { style: 'margin:10px 0 4px;' }, eq.name),
      el('p', { class: 'cyan', style: 'font-size:13px; margin-bottom:14px;' }, `${eq.mission} · ${eq.destination} · ${eq.type}`),
      infoRow('Launch / Arrival', eq.launchDate),
      infoRow('Objective', eq.objective),
      infoRow('Achievement', eq.achievement),
      infoRow('Current Status', eq.status),
      infoRow('Historical Story', eq.historicalInfo),
      el('a', { href: eq.source, target: '_blank', rel: 'noopener noreferrer', class: 'muted', style: 'font-size:12px;' }, 'View NASA / official source ↗'),
      el('button', { class: 'btn btn-gold', style: 'margin-top:16px; width:100%;', onClick: () => { closeModal(); onDone(); } }, 'CONTINUE'),
    ]);
    openModal(resultBox);
    if (!already) notify(`🔭 +${XP_VALUES.discover} XP — ${eq.name} discovered!`);
  }, 1800);
}

function infoRow(label, value) {
  return el('div', { style: 'margin-bottom:10px;' }, [
    el('div', { class: 'muted', style: 'font-size:11px; text-transform:uppercase; letter-spacing:0.1em;' }, label),
    el('div', { style: 'font-size:14px; line-height:1.5;' }, value),
  ]);
}

function finishLevel(levelId) {
  const level = LEVELS[levelId];
  openQuiz(level.quizId, () => {
    Game.completeMission(levelId);
    const box = el('div', { class: 'text-center' }, [
      el('div', { class: level.badge ? 'badge-unlocked' : '', style: 'font-size:46px; display:inline-block; border-radius:50%;' }, level.badge ? '🏅' : '🏁'),
      el('h2', { class: 'gold', style: 'margin:10px 0;' }, level.badge ? `BADGE UNLOCKED: ${level.badge}` : 'MISSION COMPLETE'),
      el('p', { class: 'muted' }, `+${level.xpReward} XP${level.badge ? ` · Badge unlocked: ${level.badge}` : ''}`),
      el('button', { class: 'btn btn-primary', style: 'margin-top:14px;', onClick: () => { closeModal(); renderExplorationMap(level.campaign); } }, 'CONTINUE'),
    ]);
    openModal(box);
  });
}

/* ============================== QUIZ ============================== */
function openQuiz(quizId, onDone) {
  const q = QUIZZES[quizId];
  const box = el('div', {}, [
    el('div', { class: 'gold font-hud', style: 'font-size:12px; letter-spacing:0.2em;' }, 'SPACE QUIZ'),
    el('h3', { style: 'margin:10px 0 16px;' }, q.question),
  ]);
  const answersWrap = el('div', { style: 'display:flex; flex-direction:column; gap:10px;' });
  q.answers.forEach((answer, i) => {
    const btn = el('button', { class: 'btn btn-ghost', style: 'text-align:left;' }, answer);
    btn.addEventListener('click', () => {
      answersWrap.querySelectorAll('button').forEach((b) => (b.disabled = true));
      const correct = i === q.correct;
      btn.style.borderColor = correct ? 'var(--gold)' : 'var(--mars)';
      Game.recordQuizResult(correct);
      const explain = el('div', { style: 'margin-top:16px;' }, [
        el('p', { class: correct ? 'gold' : 'mars-color', style: 'font-weight:600;' }, correct ? '✅ Correct!' : `❌ Not quite — correct answer: ${q.answers[q.correct]}`),
        el('p', { class: 'muted', style: 'margin-top:8px; line-height:1.6;' }, q.explanation),
        el('button', { class: 'btn btn-primary', style: 'margin-top:14px; width:100%;', onClick: () => { closeModal(); onDone(); } }, 'CONTINUE'),
      ]);
      box.appendChild(explain);
    });
    answersWrap.appendChild(btn);
  });
  box.appendChild(answersWrap);
  openModal(box);
}

/* ============================ COLLECTION ============================ */
function renderCollection() {
  const screen = document.getElementById('screen-collection');
  screen.innerHTML = '';
  const inner = el('div', { class: 'screen-inner' });
  inner.appendChild(el('div', { class: 'flex-between', style: 'width:100%;' }, [
    el('button', { class: 'btn btn-ghost', onClick: renderMainMenu }, '← MENU'),
    el('h2', { class: 'font-hud cyan' }, 'MY COLLECTION'),
    el('div', { style: 'width:90px;' }),
  ]));

  const grid = el('div', { class: 'grid grid-3', style: 'width:100%;' });
  EQUIPMENT_LIST.forEach((eq) => {
    const discovered = Game.isDiscovered(eq.id);
    if (!discovered) {
      grid.appendChild(el('div', { class: 'card locked text-center' }, [
        el('div', { style: 'font-size:30px;' }, '❓'),
        el('div', { class: 'muted', style: 'margin-top:8px;' }, 'Undiscovered'),
      ]));
      return;
    }
    grid.appendChild(el('div', { class: 'card', style: 'cursor:pointer;', onClick: () => showArchiveEntry(eq.id) }, [
      el('div', { class: 'font-hud', style: 'font-size:14px;' }, eq.name),
      el('div', { class: 'muted', style: 'font-size:12px; margin-top:4px;' }, `${eq.destination} · ${eq.type}`),
    ]));
  });
  inner.appendChild(grid);
  screen.appendChild(inner);
  showScreen('screen-collection');
}

function showArchiveEntry(id) {
  openDiscovery(id, closeModal);
}

/* =========================== ACHIEVEMENTS =========================== */
function renderAchievements() {
  const screen = document.getElementById('screen-achievements');
  screen.innerHTML = '';
  const inner = el('div', { class: 'screen-inner' });
  inner.appendChild(el('div', { class: 'flex-between', style: 'width:100%;' }, [
    el('button', { class: 'btn btn-ghost', onClick: renderMainMenu }, '← MENU'),
    el('h2', { class: 'font-hud gold' }, 'ACHIEVEMENTS'),
    el('div', { style: 'width:90px;' }),
  ]));
  const grid = el('div', { class: 'grid grid-3', style: 'width:100%;' });
  Object.values(ACHIEVEMENTS).forEach((a) => {
    const unlocked = Game.state.achievements.includes(a.id);
    grid.appendChild(el('div', {
      class: 'card text-center',
      style: unlocked ? 'box-shadow:0 0 24px rgba(244,199,106,0.35); border-color:var(--gold);' : 'opacity:0.5;',
    }, [
      el('div', { style: 'font-size:30px;' }, unlocked ? '🏅' : '🔒'),
      el('div', { class: 'font-hud', style: 'font-size:13px; margin-top:8px;' }, a.name),
      el('div', { class: 'muted', style: 'font-size:12px; margin-top:4px;' }, a.description),
    ]));
  });
  inner.appendChild(grid);
  screen.appendChild(inner);
  showScreen('screen-achievements');
}

/* ============================= SETTINGS ============================= */
function renderSettings() {
  const screen = document.getElementById('screen-settings');
  screen.innerHTML = '';
  const s = Game.state;
  const inner = el('div', { class: 'screen-inner glass', style: 'padding:36px; max-width:480px;' });
  inner.appendChild(el('div', { class: 'flex-between', style: 'width:100%;' }, [
    el('h2', { class: 'font-hud' }, 'SETTINGS'),
    el('button', { class: 'btn btn-ghost', onClick: renderMainMenu }, '← MENU'),
  ]));

  const soundBtn = el('button', { class: 'btn', onClick: () => {
    s.soundOn = !s.soundOn; Game.save(); soundBtn.textContent = s.soundOn ? '🔊 SOUND ON' : '🔇 SOUND OFF';
  } }, s.soundOn ? '🔊 SOUND ON' : '🔇 SOUND OFF');
  inner.appendChild(soundBtn);

  inner.appendChild(el('p', { class: 'muted', style: 'margin-top:20px;' }, `Difficulty: ${s.difficulty === 'expert' ? 'Expert Mode' : 'Explorer Mode'}`));

  const resetBtn = el('button', { class: 'btn btn-mars', style: 'margin-top:24px;', onClick: () => {
    if (confirm('Reset ALL progress? This cannot be undone.')) {
      Game.reset();
      renderIntro();
    }
  } }, '⚠ RESET PROGRESS');
  inner.appendChild(resetBtn);

  screen.appendChild(inner);
  showScreen('screen-settings');
}

/* ============================== BOOT ============================== */
window.addEventListener('DOMContentLoaded', () => {
  renderIntro();
});
