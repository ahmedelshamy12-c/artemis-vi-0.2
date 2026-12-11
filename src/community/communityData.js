/**
 * communityData.js
 * Seed content for the Community section: the crew roster, the channel
 * list, and a handful of sample messages so a fresh browser has something
 * to show. Everything here is client-side demo data — see README §10 for
 * how to point the same UI at a real backend.
 */

export const ROLES = {
  lead: { label: 'Mission Lead', order: 0, color: '#f0d8a8' },
  team: { label: 'Flight Crew', order: 1, color: '#6fe3ff' },
  crew: { label: 'Explorers', order: 2, color: '#a7b4d0' },
};

export const MEMBERS = [
  { id: 'rahma', name: 'Rahma', role: 'lead', status: 'online', title: 'Mission Lead · Team Artemis VI' },
  { id: 'ahmed', name: 'Ahmed', role: 'team', status: 'online', title: 'Flight Crew' },
  { id: 'abdelrahman', name: 'Abdelrahman', role: 'team', status: 'idle', title: 'Flight Crew' },
  { id: 'lina', name: 'Lina', role: 'team', status: 'online', title: 'Flight Crew' },
  { id: 'youssef', name: 'Youssef', role: 'team', status: 'offline', title: 'Flight Crew' },
  { id: 'farida', name: 'Farida', role: 'team', status: 'online', title: 'Flight Crew' },
];

export const CHANNEL_GROUPS = [
  {
    id: 'start',
    label: 'Start Here',
    channels: [
      {
        id: 'welcome',
        name: 'welcome',
        topic: 'Start here — who we are, and the one rule: be kind to each other.',
        readOnly: false,
      },
      {
        id: 'announcements',
        name: 'announcements',
        topic: 'Official team updates. Big news only.',
        readOnly: false,
      },
    ],
  },
  {
    id: 'mission',
    label: 'Mission Control',
    channels: [
      { id: 'general', name: 'general', topic: 'Anything and everything about the project.' },
      { id: 'build-log', name: 'build-log', topic: 'What changed today: commits, fixes, new screens.' },
      { id: 'showcase', name: 'showcase', topic: 'Screenshots, clips, and things you are proud of.' },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    channels: [
      { id: 'help', name: 'help', topic: 'Stuck on something? Ask here — no question is too small.' },
      { id: 'ideas', name: 'ideas', topic: 'Feature ideas for the explorer, the game, or this space.' },
    ],
  },
];

export const CHANNELS = CHANNEL_GROUPS.flatMap((g) => g.channels);

export const QUICK_REACTIONS = ['🚀', '🔥', '🌕', '👏', '💡', '✅'];

export const COMPOSER_EMOJI = [
  '🚀', '🌕', '🔴', '🛰️', '⭐', '✨',
  '🔥', '💡', '✅', '👏', '🎉', '🎮',
  '📸', '🧑‍🚀', '🌌', '❤️', '😂', '🙌',
];

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * Builds the sample conversation. Times are relative to `now` so the chat
 * always looks alive, and a day divider shows up between the two days.
 */
export function buildSeedMessages(now = Date.now()) {
  const at = (msAgo) => now - msAgo;

  const m = (id, channelId, authorId, body, msAgo, extra = {}) => ({
    id,
    channelId,
    authorId,
    body,
    ts: at(msAgo),
    reactions: {},
    replyTo: null,
    demo: true,
    ...extra,
  });

  return [
    m(
      'seed-w1',
      'welcome',
      'rahma',
      'Welcome to ARTEMIS VI HQ 🚀\n\nThis is our own little corner of the internet: one place for the build, the game, the photos, and the chaos in between. Introduce yourself in #general when you get here.',
      2 * DAY + 3 * HOUR
    ),
    m(
      'seed-w2',
      'welcome',
      'rahma',
      'Three things that make this place work:\n1. Ask early — #help exists so nobody gets stuck alone.\n2. Post what you made — #showcase is not bragging, it is how the rest of us learn.\n3. Be decent. That is the whole rulebook.',
      2 * DAY + 2 * HOUR
    ),
    m(
      'seed-a1',
      'announcements',
      'rahma',
      'Submission update: the 3D explorer and ARTEMIS VI: The Lost Legacy are both live in the same build now. One link, two experiences — the globe for the story, the game for the fun.',
      1 * DAY + 5 * HOUR,
      { reactions: { '🚀': ['ahmed', 'lina', 'farida'], '🔥': ['youssef'] } }
    ),
    m(
      'seed-a2',
      'announcements',
      'rahma',
      'Reminder for everyone: coordinates on the globe are labeled confirmed or approximate. If you add a marker, add the source too — that is what makes this a real submission and not a pretty toy.',
      1 * DAY + 4 * HOUR,
      { reactions: { '✅': ['abdelrahman', 'lina'] } }
    ),
    m(
      'seed-g1',
      'general',
      'ahmed',
      'Okay the new globe lighting is so much better. You can actually see the terminator line now instead of everything being flat grey.',
      1 * DAY + 2 * HOUR
    ),
    m(
      'seed-g2',
      'general',
      'lina',
      'I keep dragging the Moon around instead of reading the mission cards 😅',
      1 * DAY + 1 * HOUR,
      { reactions: { '😂': ['ahmed', 'rahma', 'farida'] } }
    ),
    m(
      'seed-g3',
      'general',
      'farida',
      'Same. Also: the Tranquility Base marker is exactly where it should be. I checked against the LRO images twice because I did not believe it.',
      22 * HOUR
    ),
    m(
      'seed-g4',
      'general',
      'rahma',
      'That is the whole point of this project. Everything we claim, we can point at a source for.',
      20 * HOUR,
      { reactions: { '💡': ['lina', 'youssef'] } }
    ),
    m(
      'seed-b1',
      'build-log',
      'abdelrahman',
      'Pushed: search now matches mission names as well as equipment names. Filter panel resets properly when you switch planets.',
      3 * DAY + 6 * HOUR
    ),
    m(
      'seed-b2',
      'build-log',
      'rahma',
      'Game save is on localStorage under artemisvi-save-v1, so XP and badges survive a refresh. Do not rename that key unless you want everyone to lose their progress.',
      3 * DAY + 4 * HOUR,
      { reactions: { '✅': ['ahmed'] } }
    ),
    m(
      'seed-b3',
      'build-log',
      'ahmed',
      'Mobile pass: the navbar now fits on a 360px screen without wrapping. Fullscreen button still hides behind the browser chrome on iOS, which I am choosing to ignore for now.',
      6 * HOUR
    ),
    m(
      'seed-s1',
      'showcase',
      'lina',
      'Screenshot of the Mars view with the Perseverance marker open. The little glow on the marker is doing a lot of work here.',
      2 * DAY + 30 * MINUTE,
      { reactions: { '🔥': ['rahma', 'ahmed', 'farida'], '🌕': ['youssef'] } }
    ),
    m(
      'seed-s2',
      'showcase',
      'farida',
      'Finally beat the Mars campaign in our own game. The quiz on Viking 1 nearly got me.',
      9 * HOUR,
      { reactions: { '🎉': ['rahma', 'lina'] } }
    ),
    m(
      'seed-h1',
      'help',
      'youssef',
      'If a texture URL does not send CORS headers the globe silently falls back to a wireframe. Took me an hour to figure out that was not a bug in my code.',
      1 * DAY + 8 * HOUR
    ),
    m(
      'seed-h2',
      'help',
      'rahma',
      'Yeah, that fallback is intentional — better a plain sphere than a fake photo. Check the console, it names the blocked URL.',
      1 * DAY + 7 * HOUR,
      { reactions: { '✅': ['youssef'] } }
    ),
    m(
      'seed-i1',
      'ideas',
      'ahmed',
      'Idea: let people share their favourite find straight from the explorer into a channel, so the map and the conversation are the same place.',
      5 * HOUR,
      { reactions: { '💡': ['rahma', 'lina', 'farida'] } }
    ),
    m(
      'seed-i2',
      'ideas',
      'rahma',
      'I like that a lot. Start with the community page, then wire the share button once it exists.',
      4 * HOUR
    ),
  ];
}

export const AVATAR_COLORS = [
  '#d4af6a',
  '#6fe3ff',
  '#ff8a4c',
  '#9d7bff',
  '#5ce1a4',
  '#ff6f91',
];
