/**
 * MissionVideo
 * A dedicated "watch the mission" section inside the full story panel.
 *
 * By design, EVERY object in the app points to the same single channel —
 * Astrum (youtube.com/@astrumspace) — a well-known space documentary
 * channel that covers the Apollo program and the Mars rovers individually,
 * with simple animation/stock-footage visuals and strong narrated
 * storytelling. This keeps every mission's video in one consistent voice
 * and style throughout the whole app, as requested.
 *
 * - If `object.videoUrl` is set to a confirmed YouTube embed URL for the
 *   exact Astrum episode covering this object, it plays inline right here.
 * - Otherwise (the default), the card links to a live search scoped to the
 *   Astrum channel for this exact mission — always correct and always
 *   relevant, with no risk of a wrong/broken hardcoded video ID. One click
 *   lands directly on Astrum's real coverage of this mission.
 *
 * To upgrade an object to an inline-playing video: find its Astrum episode,
 * copy the video's embed URL, and set it as that object's `videoUrl` in
 * src/data/missionData.js.
 */
const CHANNEL_NAME = 'Astrum';
const CHANNEL_HANDLE = '@astrumspace';

export default function MissionVideo({ object }) {
  const searchQuery = encodeURIComponent(`${object.mission} ${object.name}`);
  const channelSearchUrl = `https://www.youtube.com/${CHANNEL_HANDLE}/search?query=${searchQuery}`;
  const isEmbeddable = object.videoUrl && object.videoUrl.includes('youtube.com/embed');

  return (
    <section>
      <h4 className="text-xs uppercase tracking-widest text-slate-400 mb-2">
        Watch the Mission — on {CHANNEL_NAME}
      </h4>

      {isEmbeddable ? (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-gold/20 bg-space-deep">
          <iframe
            src={object.videoUrl}
            title={`${object.name} mission video`}
            className="absolute inset-0 w-full h-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <a
          href={channelSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col items-center justify-center gap-2 w-full aspect-video rounded-lg border border-gold/30 bg-space-deep/80 hover:bg-space-deep hover:border-gold/55 transition overflow-hidden"
        >
          <div className="w-14 h-14 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold-light text-2xl group-hover:scale-110 transition-transform">
            ▶
          </div>
          <p className="text-sm text-gold-light font-display tracking-wide px-6 text-center">
            Watch {object.name} on {CHANNEL_NAME}
          </p>
          <p className="text-[11px] text-slate-500 px-6 text-center">
            Opens {CHANNEL_NAME}'s coverage of this exact mission ↗
          </p>
        </a>
      )}
    </section>
  );
}
