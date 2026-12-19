import { useLanguage } from '../../context/LanguageContext';

export function LotusIcon({ className = 'w-8 h-6', color = '#B45309' }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 3C26.5 12.5 23.5 22 25.5 32.5C27.5 36.5 30.2 38.5 32 39.5C33.8 38.5 36.5 36.5 38.5 32.5C40.5 22 37.5 12.5 32 3Z"
        fill={color}
        fillOpacity="0.95"
      />
      <path
        d="M28 36.5C20.5 31.5 15.5 23 14.5 12.5C21 16.8 26 24.2 28 36.5Z"
        fill={color}
        fillOpacity="0.76"
      />
      <path
        d="M36 36.5C43.5 31.5 48.5 23 49.5 12.5C43 16.8 38 24.2 36 36.5Z"
        fill={color}
        fillOpacity="0.76"
      />
      <path
        d="M25 38.5C14.5 37.5 7.5 32 3.5 22.5C12 23.8 19 29 25 38.5Z"
        fill={color}
        fillOpacity="0.52"
      />
      <path
        d="M39 38.5C49.5 37.5 56.5 32 60.5 22.5C52 23.8 45 29 39 38.5Z"
        fill={color}
        fillOpacity="0.52"
      />
      <path
        d="M17 41.5C23.5 43.5 40.5 43.5 47 41.5"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

/**
 * Subtle, symmetrical golden lotus-petal architectural SVG watermark accents for warm Amber canvases.
 */
export function LotusSectionWatermark() {
  return (
    <>
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 opacity-[0.09]"
      >
        <g transform="translate(160 160)" stroke="#B45309" strokeWidth="1.25">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M0 -138 C30 -88 30 -34 0 -6 C-30 -34 -30 -88 0 -138 Z"
              fill="#B45309"
              fillOpacity="0.20"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="146" strokeOpacity="0.45" />
        </g>
      </svg>
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 opacity-[0.09]"
      >
        <g transform="translate(160 160)" stroke="#B45309" strokeWidth="1.25">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M0 -138 C30 -88 30 -34 0 -6 C-30 -34 -30 -88 0 -138 Z"
              fill="#B45309"
              fillOpacity="0.20"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="146" strokeOpacity="0.45" />
        </g>
      </svg>
    </>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, light = false, align = 'center' }) {
  const { isBn } = useLanguage();
  const isLeft = align === 'left';
  return (
    <div className={isLeft ? 'max-w-3xl text-left' : 'mx-auto max-w-3xl text-center'}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase mb-4 ${
            light
              ? 'bg-white/12 text-amber-300 ring-1 ring-amber-300/35'
              : 'bg-amber-50 text-amber-700 ring-1 ring-amber-700/20'
          }`}
        >
          <LotusIcon className="w-6 h-4 shrink-0" color={light ? '#FCD34D' : '#B45309'} />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight ${
          isBn ? 'leading-[1.28]' : 'leading-[1.18]'
        } ${light ? 'text-white' : 'text-red-700'}`}
      >
        {title}
      </h2>

      <div className={`mt-5 flex items-center gap-3.5 ${isLeft ? 'justify-start' : 'justify-center'}`}>
        <span
          className={`h-[1.5px] w-14 rounded-full bg-gradient-to-r from-transparent ${
            light ? 'to-amber-300' : 'to-amber-700/60'
          }`}
        />
        <LotusIcon className="w-10 h-7 shrink-0" color={light ? '#FCD34D' : '#B45309'} />
        <span
          className={`h-[1.5px] w-14 rounded-full bg-gradient-to-l from-transparent ${
            light ? 'to-amber-300' : 'to-amber-700/60'
          }`}
        />
      </div>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            light ? 'text-white/85' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
