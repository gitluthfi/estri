// Illustrations drawn specifically for estri. They use the app's own
// paper/ember palette through Tailwind classes, so they follow light/dark
// mode automatically. All are decorative (aria-hidden).

type ArtProps = { className?: string };

const frame = (className: string | undefined) => ({
  viewBox: "0 0 200 150",
  className: className ?? "h-32 w-auto",
  "aria-hidden": true as const,
  fill: "none",
});

const Shadow = () => (
  <ellipse cx="100" cy="132" rx="62" ry="8" className="fill-paper-200 dark:fill-paper-800" opacity=".7" />
);

const Sparkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path
    d={`M${x} ${y - 6 * s}v${12 * s}M${x - 6 * s} ${y}h${12 * s}`}
    className="stroke-ember-400"
    strokeWidth="2"
    strokeLinecap="round"
  />
);

/** Empty folder / empty bucket prefix. */
export function FolderArt({ className }: ArtProps) {
  return (
    <svg {...frame(className)}>
      <Shadow />
      <path
        d="M38 46a6 6 0 0 1 6-6h28l10 10h72a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z"
        className="fill-ember-200 dark:fill-ember-800"
      />
      <g transform="rotate(-4 100 70)">
        <rect x="56" y="46" width="88" height="56" rx="5" className="fill-white stroke-paper-200 dark:fill-paper-700 dark:stroke-paper-600" />
        <path d="M68 62h44M68 74h64M68 86h34" className="stroke-paper-300 dark:stroke-paper-500" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path
        d="M38 70a6 6 0 0 1 6-6h112a6 6 0 0 1 6 6v54a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z"
        className="fill-ember-400 dark:fill-ember-500"
      />
      <path d="M38 76h124" className="stroke-white/40" strokeWidth="2" />
      <Sparkle x={166} y={38} />
      <Sparkle x={30} y={58} s={0.7} />
      <circle cx="172" cy="64" r="2.5" className="fill-ember-300" />
    </svg>
  );
}

/** No buckets registered / available. */
export function BucketArt({ className }: ArtProps) {
  return (
    <svg {...frame(className)}>
      <Shadow />
      <path
        d="M54 48v62c0 10 20 18 46 18s46-8 46-18V48z"
        className="fill-white stroke-paper-300 dark:fill-paper-900 dark:stroke-paper-600"
        strokeWidth="2.5"
      />
      <ellipse cx="100" cy="48" rx="46" ry="14" className="fill-paper-100 stroke-paper-300 dark:fill-paper-800 dark:stroke-paper-600" strokeWidth="2.5" />
      <ellipse cx="100" cy="48" rx="32" ry="8" className="fill-paper-200 dark:fill-paper-950" />
      <path d="M54 80c0 10 20 18 46 18s46-8 46-18" className="stroke-paper-300 dark:stroke-paper-600" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" />
      <circle cx="148" cy="38" r="15" className="fill-ember-500" />
      <path d="M148 31v14M141 38h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <Sparkle x={42} y={34} s={0.8} />
    </svg>
  );
}

/** No AWS credential profiles. */
export function KeyArt({ className }: ArtProps) {
  return (
    <svg {...frame(className)}>
      <Shadow />
      <rect x="36" y="38" width="128" height="80" rx="12" className="fill-white stroke-paper-300 dark:fill-paper-900 dark:stroke-paper-600" strokeWidth="2.5" />
      <path d="M52 100h60M52 110h36" className="stroke-paper-200 dark:stroke-paper-700" strokeWidth="4" strokeLinecap="round" />
      <circle cx="78" cy="68" r="14" className="stroke-ember-500" strokeWidth="6" />
      <path d="M92 68h46m-12 0v12m-14-12v9" className="stroke-ember-500" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="78" cy="68" r="3" className="fill-ember-200 dark:fill-ember-900" />
      <Sparkle x={170} y={34} />
    </svg>
  );
}

/** No audit-log activity. */
export function LogArt({ className }: ArtProps) {
  return (
    <svg {...frame(className)}>
      <Shadow />
      <rect x="52" y="22" width="96" height="104" rx="10" className="fill-white stroke-paper-300 dark:fill-paper-900 dark:stroke-paper-600" strokeWidth="2.5" />
      {[44, 66, 88].map((y, i) => (
        <g key={y}>
          <circle cx="68" cy={y} r="6" className={["fill-ember-400", "fill-emerald-400", "fill-sky-400"][i]} />
          <path d={`M82 ${y - 3}h${[46, 38, 52][i]}M82 ${y + 5}h${[26, 30, 20][i]}`} className="stroke-paper-200 dark:stroke-paper-700" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path d="M64 108h18l6-10 8 18 6-8h24" className="stroke-ember-500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkle x={162} y={44} s={0.8} />
    </svg>
  );
}

/** Search returned nothing. */
export function SearchArt({ className }: ArtProps) {
  return (
    <svg {...frame(className)}>
      <Shadow />
      <rect x="40" y="34" width="84" height="70" rx="8" className="fill-white stroke-paper-300 dark:fill-paper-900 dark:stroke-paper-600" strokeWidth="2.5" />
      <path d="M54 54h44M54 68h30M54 82h38" className="stroke-paper-200 dark:stroke-paper-700" strokeWidth="4" strokeLinecap="round" />
      <circle cx="122" cy="88" r="24" className="fill-ember-50 stroke-ember-500 dark:fill-ember-950" strokeWidth="6" />
      <path d="m140 106 22 22" className="stroke-ember-500" strokeWidth="8" strokeLinecap="round" />
      <path d="M113 82h18M113 94c3-4 15-4 18 0" className="stroke-ember-600" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** 404. */
export function LostArt({ className }: ArtProps) {
  return (
    <svg {...frame(className)}>
      <Shadow />
      <text
        x="100"
        y="82"
        textAnchor="middle"
        className="fill-paper-200 dark:fill-paper-800"
        style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: 76, fontWeight: 700 }}
      >
        404
      </text>
      <g transform="rotate(-16 100 96)">
        <path d="M70 70v40c0 8 13 14 30 14s30-6 30-14V70z" className="fill-white stroke-paper-300 dark:fill-paper-900 dark:stroke-paper-600" strokeWidth="2.5" />
        <ellipse cx="100" cy="70" rx="30" ry="9" className="fill-paper-100 stroke-paper-300 dark:fill-paper-800 dark:stroke-paper-600" strokeWidth="2.5" />
        <ellipse cx="100" cy="70" rx="21" ry="5" className="fill-ember-500" />
      </g>
      <path d="M142 96c4 6 4 12 0 16-4-4-4-10 0-16z" className="fill-ember-400" />
      <path d="M154 108c3 4 3 8 0 11-3-3-3-7 0-11z" className="fill-ember-300" />
    </svg>
  );
}

/** Login hero: a miniature of the file browser itself. */
export function HeroArt({ className }: ArtProps) {
  const rows: { color: string; name: number; size: number }[] = [
    { color: "fill-ember-400", name: 120, size: 22 },
    { color: "fill-ember-400", name: 92, size: 22 },
    { color: "fill-violet-400", name: 140, size: 34 },
    { color: "fill-sky-400", name: 108, size: 28 },
    { color: "fill-emerald-400", name: 128, size: 40 },
  ];
  return (
    <svg viewBox="0 0 480 360" className={`overflow-visible ${className ?? "w-full max-w-lg"}`} aria-hidden fill="none">
      <circle cx="400" cy="70" r="90" className="fill-ember-200 dark:fill-ember-900" opacity=".45" />
      <circle cx="60" cy="310" r="70" className="fill-ember-100 dark:fill-ember-950" opacity=".7" />
      <g>
        <rect x="40" y="52" width="400" height="248" rx="18" className="fill-white stroke-paper-200 dark:fill-paper-900 dark:stroke-paper-700" strokeWidth="2" />
        <path d="M40 90h400" className="stroke-paper-100 dark:stroke-paper-800" strokeWidth="2" />
        <circle cx="62" cy="71" r="5" className="fill-red-300" />
        <circle cx="80" cy="71" r="5" className="fill-amber-300" />
        <circle cx="98" cy="71" r="5" className="fill-emerald-300" />
        <rect x="120" y="62" width="150" height="18" rx="9" className="fill-paper-100 dark:fill-paper-800" />
        <rect x="128" y="68" width="60" height="6" rx="3" className="fill-paper-300 dark:fill-paper-600" />
        <rect x="40" y="91" width="86" height="209" className="fill-paper-50 dark:fill-paper-950" opacity=".7" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="54" y={108 + i * 26} width={i === 0 ? 58 : 48} height="10" rx="5" className={i === 0 ? "fill-ember-300" : "fill-paper-200 dark:fill-paper-700"} />
        ))}
        {rows.map((r, i) => {
          const y = 108 + i * 36;
          return (
            <g key={i}>
              <rect x="146" y={y} width="22" height="22" rx="6" className={r.color} opacity=".9" />
              <rect x="180" y={y + 5} width={r.name} height="10" rx="5" className="fill-paper-300 dark:fill-paper-600" />
              <rect x="338" y={y + 5} width={r.size} height="10" rx="5" className="fill-paper-200 dark:fill-paper-700" />
              <rect x="384" y={y + 5} width="38" height="10" rx="5" className="fill-paper-200 dark:fill-paper-700" />
              {i < rows.length - 1 && <path d={`M146 ${y + 29}h276`} className="stroke-paper-100 dark:stroke-paper-800" />}
            </g>
          );
        })}
      </g>
      <g>
        <rect x="288" y="232" width="164" height="64" rx="14" className="fill-white stroke-paper-200 dark:fill-paper-800 dark:stroke-paper-700" strokeWidth="2" />
        <circle cx="318" cy="264" r="15" className="fill-ember-500" />
        <path d="M318 271v-14m0 0-6 6m6-6 6 6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="342" y="252" width="82" height="9" rx="4.5" className="fill-paper-300 dark:fill-paper-600" />
        <rect x="342" y="270" width="92" height="7" rx="3.5" className="fill-paper-100 dark:fill-paper-700" />
        <rect x="342" y="270" width="64" height="7" rx="3.5" className="fill-ember-400" />
      </g>
      <g>
        <circle cx="46" cy="262" r="20" className="fill-emerald-500" />
        <path d="m37 262 7 7 12-14" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
