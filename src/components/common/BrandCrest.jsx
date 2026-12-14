import { RESOURCES } from '../../data/siteContent';

const SIZE_CLASSES = {
  sm: 'h-11 w-11 p-1.5',
  md: 'h-12 w-12 p-1.5',
  lg: 'h-14 w-14 p-2',
};

/**
 * Unified Officers Club Dhaka crest component.
 * Applies a consistent circular border on dark surfaces and across the navbar.
 */
export function BrandCrest({ alt, surface = 'dark', size = 'md', className = '' }) {
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const surfaceClass =
    surface === 'dark'
      ? 'bg-white/95 ring-2 ring-lotus-300/85 shadow-[0_4px_16px_rgba(6,18,41,0.45)]'
      : 'bg-white ring-1 ring-navy-900/15 group-hover:ring-lotus-400 shadow-xs';

  return (
    <div
      className={`relative flex items-center justify-center rounded-full shrink-0 transition-all duration-300 ${sizeClass} ${surfaceClass} ${className}`}
    >
      <img
        src={RESOURCES.logoLocal}
        alt={alt}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
