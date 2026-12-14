import { useEffect, useState } from 'react';

/**
 * Loads remote photography (e.g. Flickr CDN) with referrerPolicy="no-referrer"
 * and gracefully falls back to a verified local asset if blocked or rate-limited.
 */
export function ResilientImage({
  src,
  fallback,
  alt,
  className = '',
  loading = 'lazy',
  ...rest
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
  }, [src]);

  const handleError = () => {
    if (fallback && currentSrc !== fallback) {
      setCurrentSrc(fallback);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={handleError}
      className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-90'}`}
      {...rest}
    />
  );
}
