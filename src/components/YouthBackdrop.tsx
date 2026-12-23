import type { PageId } from '../types';

interface YouthBackdropProps {
  activePage: PageId;
}

const DUSTY_PAGES: ReadonlySet<PageId> = new Set([
  'programs',
  'projects',
  'impact',
]);

const STAR_FIELD = [
  { cx: 88, cy: 96, r: 1.1, delay: 'a' },
  { cx: 230, cy: 62, r: 1.4, delay: 'b' },
  { cx: 365, cy: 148, r: 1, delay: 'a' },
  { cx: 512, cy: 84, r: 1.3, delay: 'b' },
  { cx: 642, cy: 128, r: 0.9, delay: 'a' },
  { cx: 794, cy: 76, r: 1.5, delay: 'b' },
  { cx: 938, cy: 154, r: 1.1, delay: 'a' },
  { cx: 1086, cy: 92, r: 1.3, delay: 'b' },
  { cx: 1244, cy: 68, r: 1.1, delay: 'a' },
  { cx: 1372, cy: 146, r: 1.5, delay: 'b' },
  { cx: 132, cy: 412, r: 1.2, delay: 'b' },
  { cx: 294, cy: 368, r: 0.9, delay: 'a' },
  { cx: 438, cy: 504, r: 1.3, delay: 'b' },
  { cx: 618, cy: 446, r: 1, delay: 'a' },
  { cx: 842, cy: 488, r: 1.2, delay: 'b' },
  { cx: 1018, cy: 422, r: 1.1, delay: 'a' },
  { cx: 1184, cy: 526, r: 1.4, delay: 'b' },
  { cx: 1356, cy: 382, r: 1.1, delay: 'a' },
  { cx: 96, cy: 718, r: 1.4, delay: 'a' },
  { cx: 268, cy: 836, r: 1.1, delay: 'b' },
  { cx: 486, cy: 782, r: 1.3, delay: 'a' },
  { cx: 712, cy: 856, r: 1, delay: 'b' },
  { cx: 924, cy: 764, r: 1.4, delay: 'a' },
  { cx: 1142, cy: 842, r: 1.1, delay: 'b' },
  { cx: 1364, cy: 798, r: 1.3, delay: 'a' },
] as const;

export function YouthBackdrop({ activePage }: YouthBackdropProps) {
  const isDustyPage = DUSTY_PAGES.has(activePage);

  return (
    <div
      aria-hidden="true"
      data-backdrop-page={activePage}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050506]"
    >
      {/* Pure monochrome smoky ash clouds (stronger on dusty pages) */}
      <div
        className={`mono-smoke-orb mono-smoke-orb-a transition-opacity duration-500 ${
          isDustyPage ? 'opacity-100' : 'opacity-60'
        }`}
      />
      <div
        className={`mono-smoke-orb mono-smoke-orb-b transition-opacity duration-500 ${
          isDustyPage ? 'opacity-95' : 'opacity-50'
        }`}
      />
      <div
        className={`mono-smoke-orb mono-smoke-orb-c transition-opacity duration-500 ${
          activePage === 'impact' || activePage === 'projects'
            ? 'opacity-90'
            : 'opacity-45'
        }`}
      />

      {/* Coordinate studio grid + dot matrix + subtle Y2K scanlines */}
      <div
        className={`youth-grid-layer transition-opacity duration-500 ${
          activePage === 'programs' || activePage === 'admin'
            ? 'opacity-95'
            : 'opacity-55'
        }`}
      />
      <div
        className={`youth-dots-layer transition-opacity duration-500 ${
          isDustyPage ? 'opacity-80' : 'opacity-45'
        }`}
      />
      <div
        className={`y2k-scanlines-layer transition-opacity duration-500 ${
          activePage === 'events' || activePage === 'tournament'
            ? 'opacity-35'
            : 'opacity-20'
        }`}
      />

      {/* Monochrome Y2K Starfield, Chrome Geometry & Page-Specific Compositions */}
      <svg
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="mono-chrome-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="24%" stopColor="rgba(212, 212, 216, 0.55)" />
            <stop offset="50%" stopColor="rgba(255, 255, 255, 0.92)" />
            <stop offset="76%" stopColor="rgba(161, 161, 170, 0.5)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>

          <linearGradient id="mono-orbit-silver" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.06)" />
            <stop offset="35%" stopColor="rgba(255, 255, 255, 0.72)" />
            <stop offset="68%" stopColor="rgba(212, 212, 216, 0.45)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.08)" />
          </linearGradient>

          <linearGradient id="mono-star-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e4e4e7" />
            <stop offset="100%" stopColor="#a1a1aa" />
          </linearGradient>

          <linearGradient id="mono-ribbon-gloss" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="28%" stopColor="rgba(228, 228, 231, 0.14)" />
            <stop offset="50%" stopColor="rgba(255, 255, 255, 0.22)" />
            <stop offset="74%" stopColor="rgba(161, 161, 170, 0.12)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>

          <linearGradient id="mono-beam-down" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.18)" />
            <stop offset="65%" stopColor="rgba(255, 255, 255, 0.04)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>

          <filter id="mono-glow-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="mono-ribbon-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
        </defs>

        {/* Persistent pinpoint monochrome starfield across all pages */}
        <g>
          {STAR_FIELD.map((star, idx) => (
            <circle
              key={idx}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#ffffff"
              className={star.delay === 'a' ? 'y2k-star-a' : 'y2k-star-b'}
              opacity={0.55}
            />
          ))}
        </g>

        {/* HOME: Classic Y2K Chrome Orbits + Wireframe Globe + Liquid Silver Ribbon */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activePage === 'home' ? 1 : 0 }}
        >
          <path
            d="M -100 220 C 240 90, 520 340, 860 190 C 1120 80, 1300 240, 1540 130 L 1540 195 C 1280 305, 1110 155, 860 260 C 510 410, 230 165, -100 285 Z"
            fill="url(#mono-ribbon-gloss)"
            filter="url(#mono-ribbon-blur)"
          />
          <ellipse
            cx="720"
            cy="275"
            rx="595"
            ry="138"
            transform="rotate(-11 720 275)"
            fill="none"
            stroke="url(#mono-orbit-silver)"
            strokeWidth="1.35"
            opacity="0.72"
          />
          <ellipse
            cx="720"
            cy="275"
            rx="626"
            ry="154"
            transform="rotate(-11 720 275)"
            fill="none"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="0.85"
            strokeDasharray="4 10"
          />
          <ellipse
            cx="720"
            cy="295"
            rx="460"
            ry="105"
            transform="rotate(9 720 295)"
            fill="none"
            stroke="url(#mono-chrome-stroke)"
            strokeWidth="1"
            opacity="0.52"
          />
          <circle cx="152" cy="356" r="4.5" fill="#ffffff" filter="url(#mono-glow-soft)" />
          <circle cx="1282" cy="192" r="5.5" fill="#e4e4e7" filter="url(#mono-glow-soft)" />
          <circle cx="1142" cy="382" r="3.5" fill="#d4d4d8" filter="url(#mono-glow-soft)" />

          {/* Upper-right Y2K Wireframe Globe */}
          <g
            transform="translate(1275, 225) rotate(-14)"
            stroke="rgba(255, 255, 255, 0.24)"
            strokeWidth="0.95"
            fill="none"
          >
            <circle cx="0" cy="0" r="118" />
            <ellipse cx="0" cy="0" rx="118" ry="44" />
            <ellipse cx="0" cy="0" rx="118" ry="82" />
            <ellipse cx="0" cy="0" rx="46" ry="118" />
            <ellipse cx="0" cy="0" rx="86" ry="118" />
            <line x1="-118" y1="0" x2="118" y2="0" />
            <line x1="0" y1="-118" x2="0" y2="118" />
          </g>

          {/* Lower-left Wireframe Counter-Arc */}
          <g
            transform="translate(115, 815) rotate(18)"
            stroke="rgba(255, 255, 255, 0.18)"
            strokeWidth="0.9"
            fill="none"
          >
            <circle cx="0" cy="0" r="140" />
            <ellipse cx="0" cy="0" rx="140" ry="54" />
            <ellipse cx="0" cy="0" rx="58" ry="140" />
            <line x1="-140" y1="0" x2="140" y2="0" />
          </g>
        </g>

        {/* PROGRAMS: Dusty Meridian Blueprint & Architectural Draft Rings */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activePage === 'programs' ? 1 : 0 }}
        >
          <g
            transform="translate(720, 440)"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="0.9"
            fill="none"
          >
            <circle cx="0" cy="0" r="340" strokeDasharray="3 11" />
            <circle cx="0" cy="0" r="240" />
            <ellipse cx="0" cy="0" rx="340" ry="115" />
            <ellipse cx="0" cy="0" rx="130" ry="340" />
            <line x1="-420" y1="0" x2="420" y2="0" opacity="0.55" />
            <line x1="0" y1="-390" x2="0" y2="390" opacity="0.55" />
          </g>
          <path
            d="M -60 260 L 1500 260 M -60 720 L 1500 720"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
            strokeDasharray="6 14"
          />
        </g>

        {/* TOURNAMENT: High-Contrast Monochrome Precision Reticle & Chrome Speed Vectors */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activePage === 'tournament' ? 1 : 0 }}
        >
          <g
            transform="translate(1160, 290)"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1"
            fill="none"
          >
            <circle cx="0" cy="0" r="210" strokeDasharray="8 8" />
            <circle cx="0" cy="0" r="142" />
            <circle cx="0" cy="0" r="68" stroke="rgba(255, 255, 255, 0.42)" />
            <line x1="-250" y1="0" x2="250" y2="0" opacity="0.5" />
            <line x1="0" y1="-250" x2="0" y2="250" opacity="0.5" />
          </g>
          <path
            d="M -120 790 L 580 180 M -40 860 L 720 190 M 780 920 L 1520 290"
            stroke="url(#mono-chrome-stroke)"
            strokeWidth="1.2"
            opacity="0.52"
          />
          <ellipse
            cx="720"
            cy="520"
            rx="660"
            ry="118"
            transform="rotate(-7 720 520)"
            fill="none"
            stroke="url(#mono-orbit-silver)"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </g>

        {/* PROJECTS: Dusty Constellation Archive & Linked Star Map */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activePage === 'projects' ? 1 : 0 }}
        >
          <path
            d="M 164 156 L 390 238 L 620 174 L 912 262 L 1168 134 M 244 666 L 510 582 L 820 676 L 1228 762"
            fill="none"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="0.95"
            strokeDasharray="3 8"
          />
          <circle cx="390" cy="238" r="3" fill="#ffffff" opacity="0.7" />
          <circle cx="620" cy="174" r="3.5" fill="#ffffff" opacity="0.8" />
          <circle cx="912" cy="262" r="3" fill="#e4e4e7" opacity="0.7" />
          <circle cx="510" cy="582" r="3" fill="#ffffff" opacity="0.65" />
          <circle cx="820" cy="676" r="3.5" fill="#e4e4e7" opacity="0.7" />
          <g
            transform="translate(185, 310) rotate(12)"
            stroke="rgba(255, 255, 255, 0.18)"
            strokeWidth="0.9"
            fill="none"
          >
            <circle cx="0" cy="0" r="155" />
            <ellipse cx="0" cy="0" rx="155" ry="52" />
            <ellipse cx="0" cy="0" rx="64" ry="155" />
          </g>
        </g>

        {/* EVENTS: Monochrome Spotlight Cones & Flowing Stage Waves */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activePage === 'events' ? 1 : 0 }}
        >
          <polygon
            points="280,0 520,0 760,960 60,960"
            fill="url(#mono-beam-down)"
            opacity="0.7"
          />
          <polygon
            points="920,0 1160,0 1420,960 680,960"
            fill="url(#mono-beam-down)"
            opacity="0.55"
          />
          <path
            d="M -80 340 C 260 220, 560 440, 880 310 C 1140 205, 1320 330, 1520 260"
            fill="none"
            stroke="url(#mono-chrome-stroke)"
            strokeWidth="1.4"
            opacity="0.65"
          />
          <path
            d="M -80 385 C 280 275, 580 480, 900 355 C 1150 260, 1340 375, 1520 310"
            fill="none"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="0.9"
          />
        </g>

        {/* IMPACT: Dusty Smoky Steppe Topographic Horizon Waves */}
        <g
          className="transition-opacity duration-500"
          style={{ opacity: activePage === 'impact' ? 1 : 0 }}
        >
          <path
            d="M -100 540 C 240 420, 540 620, 880 490 C 1150 385, 1330 510, 1540 445"
            fill="none"
            stroke="url(#mono-chrome-stroke)"
            strokeWidth="1.35"
            opacity="0.6"
          />
          <path
            d="M -100 610 C 260 500, 560 685, 900 565 C 1165 465, 1345 580, 1540 525"
            fill="none"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1"
          />
          <path
            d="M -100 680 C 280 580, 580 750, 920 640 C 1180 545, 1360 650, 1540 605"
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="0.85"
            strokeDasharray="4 10"
          />
        </g>

        {/* Flowing chrome-silver lower horizon contour (shared subtly across pages) */}
        <path
          d="M -80 700 C 240 595, 520 790, 860 660 C 1140 555, 1310 680, 1520 610"
          fill="none"
          stroke="url(#mono-chrome-stroke)"
          strokeWidth="1.15"
          opacity={activePage === 'admin' ? 0.22 : 0.52}
        />

        {/* Iconic Y2K Sharp 4-Point Monochrome Chrome Starbursts */}
        <g filter="url(#mono-glow-soft)">
          <path
            className="y2k-star-a"
            d="M 164 132 Q 164 156 188 156 Q 164 156 164 180 Q 164 156 140 156 Q 164 156 164 132 Z"
            fill="url(#mono-star-chrome)"
          />
          <path
            className="y2k-star-b"
            d="M 196 118 Q 196 128 206 128 Q 196 128 196 138 Q 196 128 186 128 Q 196 128 196 118 Z"
            fill="#ffffff"
          />
          <path
            className="y2k-star-b"
            d="M 1168 112 Q 1168 134 1190 134 Q 1168 134 1168 156 Q 1168 134 1146 134 Q 1168 134 1168 112 Z"
            fill="url(#mono-star-chrome)"
          />
          <path
            className="y2k-star-a"
            d="M 1318 456 Q 1318 470 1332 470 Q 1318 470 1318 484 Q 1318 470 1304 470 Q 1318 470 1318 456 Z"
            fill="#e4e4e7"
          />
          <path
            className="y2k-star-b"
            d="M 1228 742 Q 1228 762 1248 762 Q 1228 762 1228 782 Q 1228 762 1208 762 Q 1228 762 1228 742 Z"
            fill="url(#mono-star-chrome)"
          />
          <path
            className="y2k-star-a"
            d="M 244 652 Q 244 666 258 666 Q 244 666 244 680 Q 244 666 230 666 Q 244 666 244 652 Z"
            fill="#d4d4d8"
          />
        </g>

        {/* Crisp Y2K geometric target crosshairs */}
        <g stroke="rgba(255, 255, 255, 0.28)" strokeWidth="1">
          <path d="M 112 310 v 14 M 105 317 h 14" />
          <path d="M 1346 610 v 14 M 1339 617 h 14" />
          <path d="M 332 820 v 12 M 326 826 h 12" />
        </g>
      </svg>

      {/* Dusty analog chalk & stardust speckle texture (amplified on dusty pages) */}
      <div
        className={`mono-dust-speckles transition-opacity duration-500 ${
          isDustyPage ? 'opacity-80' : 'opacity-28'
        }`}
      />
      <div
        className={`mono-dust-grain transition-opacity duration-500 ${
          isDustyPage ? 'opacity-[0.11]' : 'opacity-[0.045]'
        }`}
      />
      {/* Soft monochrome editorial vignette */}
      <div className="mono-dust-vignette" />
    </div>
  );
}
