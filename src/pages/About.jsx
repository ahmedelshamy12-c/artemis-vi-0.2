import { motion } from 'framer-motion';

const TEAM = [
  { name: 'Ahmed', role: 'Team Member' },
  { name: 'Abdelrahman', role: 'Team Member' },
  { name: 'Lina', role: 'Team Member' },
  { name: 'Rahma', role: 'Leader' },
  { name: 'Youssef', role: 'Team Member' },
  { name: 'Farida', role: 'Team Member' },
];

const SOURCES = [
  {
    category: 'Mission data & coordinates',
    items: [
      'NASA Science / NSSDC (Apollo program mission pages)',
      'NASA/JPL Mars Exploration Rover & Mars 2020 mission pages',
      'NASA/JPL InSight & Viking mission pages',
      'Wikipedia mission articles (Luna, Lunokhod, Chang\'e, Chandrayaan, SLIM, Mars 3/6, Beagle 2, Schiaparelli, and more)',
    ],
  },
  {
    category: 'Planet surface imagery (3D globe textures)',
    items: [
      'Moon: NASA Clementine/USGS data, via the Three.js project',
      'Mars: NASA/JPL/USGS Viking MDIM color mosaic',
    ],
  },
  {
    category: 'Mission video storytelling',
    items: ["Astrum (youtube.com/@astrumspace) — space documentary channel"],
  },
  {
    category: 'Technology used to build this',
    items: [
      'React + Vite, Three.js (via React Three Fiber & drei)',
      'Tailwind CSS, Framer Motion',
    ],
  },
];

export default function About() {
  return (
    <div className="relative w-full min-h-full overflow-y-auto">
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-14 space-y-14">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3"
        >
          <h1 className="font-display text-3xl shimmer-text tracking-wide">About This Project</h1>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            <span className="text-gold-light">Abandoned but Not Forgotten</span> is a submission for the
            NASA Space Apps Challenge. It's an interactive 3D atlas of the Moon and Mars that maps real,
            historical human-made equipment — rovers, landers, and descent stages — left behind on each
            world, and tells the story of the mission behind every single one.
          </p>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Every marker on the globe uses a real, sourced coordinate. Where a position is a confirmed,
            precisely-imaged location, it's labeled "confirmed"; where it's the best published estimate,
            it's labeled "approximate." Nothing is invented.
          </p>
        </motion.header>

        {/* Team */}
        <section>
          <h2 className="font-display text-lg text-gold-light text-center mb-6 tracking-wide">
            The Team
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass-panel rounded-xl p-4 text-center border border-gold/15"
              >
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-gold/30 to-gold/5 border border-gold/40 flex items-center justify-center text-xl font-display text-gold-light">
                  {member.name.charAt(0)}
                </div>
                <p className="text-sm text-slate-100 font-display">{member.name}</p>
                <p className="text-[11px] text-slate-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Sources */}
        <section>
          <h2 className="font-display text-lg text-gold-light text-center mb-6 tracking-wide">
            Where Our Information Comes From
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOURCES.map((group) => (
              <div key={group.category} className="glass-panel rounded-xl p-4 border border-gold/15">
                <h3 className="text-xs uppercase tracking-widest text-gold mb-2">{group.category}</h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-slate-300 flex gap-2">
                      <span className="text-gold/60">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 text-center mt-4 max-w-xl mx-auto">
            Full, clickable source links for every individual object are available inside its own
            "Explore Full Story" panel in the 3D Explorer.
          </p>
        </section>
      </div>
    </div>
  );
}
