# Abandoned but Not Forgotten — 3D Edition 🌕🔴

A real, rotatable **3D globe** of the Moon and Mars for the NASA Space Apps
Challenge. Drag to orbit the planet, scroll to zoom, click a glowing marker
to see what humanity left behind — all floating in a starfield with a
stylized solar system drifting in the background.

Built with **React + Vite, Three.js (via React Three Fiber + drei), Tailwind
CSS, and Framer Motion.**

This is the upgraded, "luxurious" version of the project — a true 3D sphere
you orbit around, rather than a flat 2D map.

---

## 1. Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). The first load
streams real NASA-derived surface textures from the internet, so you'll need
a working connection the first time (textures are cached by the browser
after that).

```bash
npm run build
npm run preview
```

---

## 1.4. The Game — ARTEMIS VI: The Lost Legacy

A standalone, playable adventure game lives at `public/game/` — pure HTML5/CSS3/vanilla
JavaScript (no framework, per its own design requirements), accessible via the
"Play the Game 🎮" button in the navbar or directly at `/game/index.html`.

- `public/game/js/equipment.js` — real, sourced historical equipment data
- `public/game/js/missions.js` — campaigns, levels, and quiz content
- `public/game/js/achievements.js` — badges and the XP/level system
- `public/game/js/game.js` — core state + localStorage save/load (no DOM code)
- `public/game/js/ui.js` — all screen rendering and navigation
- `public/game/css/game.css` — the game's own cinematic HUD styling

Progress (name, XP, level, discoveries, completed missions, achievements,
difficulty, sound) is saved to the browser's `localStorage` under the key
`artemisvi-save-v1`, independent of the main app's own state.

---

## 1.5. Site structure

The app is now a small multi-page site (via `react-router-dom`):

- **/** — Home / landing page with the logo and a "Launch Explorer" button
- **/about** — project description, the team, and where the data/sources come from
- **/contact** — a contact form (front-end only for now — see note in `src/pages/Contact.jsx`)
- **/explore** — the full 3D Moon/Mars explorer (this is the original app)
- **/community** — ARTEMIS VI HQ: the team's community space (sign-in, channels, replies, reactions, crew list)

### Adding the real logo
Drop your logo image into the `public/` folder and name it exactly `logo.png`.
`src/components/Logo.jsx` looks for it automatically — no other code needs
to change. Until that file exists, a simple placeholder mark is shown
instead so the layout never looks broken.

---

## 2. Controls

- **Drag** — orbit the camera around the planet
- **Scroll / pinch** — zoom in and out
- **Click a glowing marker** — opens a quick-view card with an official source link
- **"Explore Full Story"** — opens the full mission panel with mission status,
  story, coordinates, and another source link
- Source links open the relevant NASA or mission-agency page in a new tab
- Bottom-right buttons: reset view, pause/resume rotation, show/hide
  markers, fullscreen

---

## 3. What's inside

```
src/
  data/
    missionData.js       ← single source of truth for every mapped object
    planetConfig.js        ← surface textures, globe radius, decorative backdrop config
  utils/
    sphereCoords.js         ← lat/lon → 3D position math
  components/
    scene/
      Globe.jsx              ← Canvas, camera, lighting, OrbitControls, rotation
      PlanetSphere.jsx         ← the textured Moon/Mars mesh
      SurfaceMarker.jsx         ← glowing marker glued to true surface coordinates
      SolarSystemBackdrop.jsx    ← starfield + decorative distant solar system
    PlanetSelector.jsx    ← Moon / Mars mode switch
    SearchBar.jsx          ← free-text search
    FilterPanel.jsx         ← type / mission filters
    GlobeControls.jsx        ← reset / rotate / markers / fullscreen buttons
    ObjectPopup.jsx            ← quick-view card on marker click
    ObjectDetailsCard.jsx       ← full mission story slide-in panel
    Explorer3D.jsx                ← ⭐ the main, reusable exported component
  App.jsx                 ← demo shell showing how to wire everything together
```

---

## 4. Imagery & accuracy — what's real and what's decorative

**Real and scientifically sourced:**
- The Moon and Mars **surface textures** are equirectangular maps built from
  NASA source data (Moon: Clementine/USGS, served via the official Three.js
  project's example assets; Mars: Viking MDIM color mosaic, NASA/JPL/USGS).
  Both are hosted on `raw.githubusercontent.com` / `gist.githubusercontent.com`,
  which send proper CORS headers — required for a cross-origin image to be
  used as a WebGL texture. (If you swap in your own texture URLs, make sure
  the host sends `Access-Control-Allow-Origin`, or textures will silently
  fail to load — see "Troubleshooting" below.)
- Every **marker position** is a real lat/lon from `missionData.js`, each
  tagged `confirmed` or `approximate` coordinate accuracy and linked to an
  official NASA archive or mission-agency source.

**Decorative only (clearly not scientific):**
- The distant "solar system" behind the main globe (sun + a handful of
  orbiting planets in `SolarSystemBackdrop.jsx`) uses made-up colors, sizes,
  distances, and orbital speeds purely for atmosphere. It is **not** a
  positionally accurate simulation of the solar system, and is kept visually
  separated (far behind, smaller, softly lit) so it's never confused with
  the real, data-driven Moon/Mars globe in the foreground.

If the real surface texture fails to load (e.g. no internet on first run),
the globe falls back to a plain wireframe sphere in the planet's accent
color — intentionally un-photorealistic, so it's never mistaken for real
imagery.

---

## 5. Data accuracy

Same dataset and conventions as the original 2D version: see
`src/data/missionData.js`. Each object is tagged
`coordinateAccuracy: 'confirmed' | 'approximate'`, and this is always shown
to the user in both the quick popup and the full story panel.

### Adding new equipment

Append an object to the `missionData` array — no other file needs to change.
Markers, search, and filters all read from this array automatically, and a
new marker's 3D position is computed automatically from its lat/lon.

---

## 6. Integrating `Explorer3D` into the rest of the project

```jsx
import Explorer3D from './components/Explorer3D';

function YourPage() {
  return (
    <Explorer3D
      initialPlanet="Moon" // or "Mars"
      onObjectSelect={(object) => {
        // fired whenever a marker is clicked
      }}
      onOpenStory={(object) => {
        // fired when the user clicks "Explore Full Story"
        // render your own story UI, or reuse <ObjectDetailsCard />
      }}
    />
  );
}
```

`src/App.jsx` is a working example: it renders `<ObjectDetailsCard />` as
the full-story panel in response to `onOpenStory`.

---

## 7. Attribution

- Lunar surface texture: NASA Clementine/USGS data, via the
  [Three.js](https://threejs.org/) project's official example assets
- Martian surface texture: NASA/JPL/USGS Viking MDIM color mosaic
- Mission photos: NASA / NASA JPL public image galleries (linked per object)
- 3D engine: [Three.js](https://threejs.org/) via
  [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) &
  [drei](https://github.com/pmndrs/drei)

---

## 8. Troubleshooting

**Globe panel shows "The 3D surface couldn't load" / page went blank on
first run:**
This almost always means a texture failed to load — most commonly because
either (a) there's no internet connection, or (b) a texture URL was changed
to a host that doesn't send CORS headers. Browsers block WebGL from reading
a cross-origin image unless the server explicitly allows it, and you'll see
a `CORS policy` error in the browser console (F12 → Console) naming the
blocked URL. An `ErrorBoundary` around the globe catches this so the rest of
the app keeps working — click **Try Again** once your connection is back, or
swap in a texture host that sends `Access-Control-Allow-Origin` (GitHub's
`raw.githubusercontent.com` and `gist.githubusercontent.com` both do).

**`npm install` / `npm run dev` fails with a PowerShell "running scripts is
disabled" error (Windows):**
Use a Command Prompt terminal in VS Code instead of PowerShell (click the
dropdown arrow next to the `+` in the Terminal panel), or run
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` once
in PowerShell.

---

## 9. Known limitations

- First load requires internet access to stream the ~2K surface textures.
- The decorative background solar system is stylized, not to scale, and not
  positionally accurate (see section 4) — by design.
- `Curiosity` and `Perseverance` are still active missions, included only so
  their historic landing sites appear on the globe; their `status` field
  makes this explicit.
- The community has no user accounts: in live mode the display name is typed,
  not verified, and the database policies are wide open for the public demo
  (see section 10).


---

## 10. The community space — ARTEMIS VI HQ

`/#/community` is a Discord-style room built into the same site: a channel
rail, a conversation, and a crew list. It is reachable from the navbar
("Community") and from a card on the Home page.

**Signing in.** There are no passwords. On first visit you get a sign-in page
where you choose a language, a display name and an avatar colour; "Just look
around" lets you read without joining. Your name, colour and read markers stay
in this browser (`artemisvi-community-v1`), in both modes below.

**Two modes, one UI**

| Mode | Where messages live | Who sees them |
| --- | --- | --- |
| Local demo (default) | `localStorage` in this browser | only you, and other tabs of the same browser |
| Live (Supabase) | the `artemis_messages` table in your Supabase project | everyone who opens the site, on any device, instantly |

The switch is the **live pill in the community header** (also reachable from
*About this space*). Nothing else in the UI changes: the channel rail, message
list, reactions, replies, search and crew list all work the same way in both
modes. In live mode the crew list is built from the people who have actually
posted, instead of the seeded demo roster.

### 10.1 Going live with Supabase (free tier, no card)

**العربية باختصار:** اعملي مشروع مجاني على supabase.com، افتحي SQL Editor
والصقي الـ SQL اللي جوه التطبيق (زر Copy SQL) واضغطي Run، وبعدين من Project
Settings ← API Keys انسخي Project URL و anon public key والصقيهم في نافذة
الشات المباشر. علشان الشات يشتغل لكل اللي يفتح الموقع، حطي نفس القيمتين في
ملف `supabase.config.json` جوه فولدر الموقع المرفوع.

1. **Create the project.** supabase.com → New project (free plan). Wait for
   provisioning to finish (a minute or two).
2. **Run the SQL.** SQL Editor → New query → paste the block from
   `src/community/supabaseConfig.js` (`SUPABASE_SQL`), or press **Copy SQL** in
   the panel. Run it. It creates the table, the index, row level security
   policies, and adds the table to the `supabase_realtime` publication.
3. **Copy two values.** Project Settings → API Keys: the **Project URL** and
   the **anon public** key. (Not `service_role` — that one must never be in a
   browser bundle.)
4. **Connect.** Paste both into the panel and press Connect. The pill turns
   green ("Live") and the panel tells you whether Realtime is subscribed. If
   Realtime is not subscribed, messages still save but do not stream: that
   almost always means the last SQL block (`alter publication`) did not run.
5. **Publish it for everyone.** The panel saves the values in your browser
   only. To make the shared room the default for every visitor, put the same
   two values in `supabase.config.json`, which sits next to `index.html` in the
   deployed folder, then re-upload the folder:

   ```json
   { "url": "https://YOUR-PROJECT.supabase.co", "key": "eyJhbGciOi..." }
   ```

   No rebuild needed. Builds can also bake it in with `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` in `.env`.

**The tradeoff, plainly.** The policies let the `anon` role read, insert,
update and delete any row in this one table. That is what a public room needs
with no login, and it is why the anon key can ship in the page — but it also
means anyone who finds the site can post, react, and delete messages (the UI
only offers delete on your own, the database does not enforce that). Do not put
private information in this room, and do not reuse the table for anything that
needs per-user permissions. Real accounts (Supabase Auth + per-user policies)
are the next step if this grows beyond a demo.

**What was verified, and what was not.** The Realtime path was exercised end to
end with two independent browser profiles: connect, send, receive, react and
delete all synced, with no console errors. That run used a local stand-in that
speaks the same PostgREST and Phoenix/Realtime wire protocol as Supabase, not a
hosted Supabase project, so the SQL and the policies above have not been
executed against Supabase itself. The first real check is step 4: the panel
reports the actual result.

**What's in it**

- Channels grouped into *Start Here*, *Mission Control* and *Support*
- Unread counts that clear when you open a channel
- Messages grouped by author, with day dividers ("Today", "Yesterday")
- Hover a message: add a reaction, reply with a quote, or delete your own
- Search inside a channel (matches text or author)
- A crew list grouped by role, online first
- Per-channel empty states, and a banner that says which mode you are in

**Where the code lives**

```
src/community/
  communityData.js      ← channels, demo crew roster, sample messages, emoji sets
  useCommunityStore.js  ← all state: localStorage in demo mode, Supabase in live mode
  supabaseConfig.js     ← the two values, URL/key validation, the SQL block
  format.js             ← time/date labels, mention + link tokenizing
src/components/community/
  ChannelSidebar.jsx  MessageList.jsx  Composer.jsx
  MemberList.jsx      IdentityModal.jsx  InfoModal.jsx  Avatar.jsx
  BackendPanel.jsx    ← the "go live" panel (URL + key + SQL + status)
src/pages/Community.jsx ← wires it together, gates on sign-in
src/pages/SignIn.jsx    ← the sign-in page (language + display name)
public/supabase.config.json ← published default for every visitor
```

**Sample messages.** In demo mode the room starts with a short conversation
from the crew so it is not empty. They are marked `demo: true` and can be
removed from the profile menu → *Clear sample messages*, or from *About this
space*. Live mode shows only real messages.

---

## 11. Languages (10, including Arabic and English)

The language picker lives on the community sign-in page, and a compact globe
menu in the navbar changes it from anywhere. The choice is remembered under
`artemisvi-lang`, and a first visit follows the browser's language when it is
one of the ten.

| Code | Language | Direction |
| --- | --- | --- |
| `en` | English | LTR |
| `ar` | العربية | **RTL** |
| `fr` | Français | LTR |
| `es` | Español | LTR |
| `de` | Deutsch | LTR |
| `it` | Italiano | LTR |
| `pt` | Português | LTR |
| `tr` | Türkçe | LTR |
| `ru` | Русский | LTR |
| `zh` | 中文 | LTR |

```
src/i18n/
  languages.js     ← the ten languages, native names, direction, detection
  translations.js  ← UI strings, one object per language
  index.jsx        ← I18nProvider + useI18n() → { t, lang, setLang, dir, isRTL }
```

Usage in a component:

```jsx
const { t } = useI18n();
t('comm.online', { n: 4 }); // → "4 online" / "4 متصل"
```

**What is translated today:** the navigation, the sign-in page, and the whole
community section — every string a visitor meets on that path.

**What is not, yet:** the long-form editorial pages (Home marketing copy,
About, Contact, and the mission dossiers inside the explorer). Those need
careful human translation, not a UI pass. The plumbing is ready: add the keys
to `translations.js` and call `t()` in the page. Channel names and topics stay
in English on purpose — like most Discord servers, the channel names are part
of the product's naming.

**Arabic and right-to-left.** `document.documentElement.dir` is set to `rtl`
for Arabic, which flips the whole layout; the CSS swaps in the Tajawal font
(Cinzel and Rajdhani have no Arabic glyphs) and drops letter-spacing, which
would otherwise break Arabic letter joins. Message bodies, inputs and quoted
replies use `dir="auto"` so English text inside an Arabic room still reads
left-to-right.

**Adding an eleventh language:** add an entry to `languages.js`, copy the `en`
block in `translations.js`, translate the values, done — the pickers and
`dir` handling pick it up automatically.
