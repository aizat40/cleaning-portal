import { useState } from 'react';

export default function Photo({ src, alt, loading = 'lazy', width = 1200, height = 800 }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="photo-fallback" role="img" aria-label={`${alt} (image unavailable)`}>Illustrative image unavailable</div>;
  return <img className="photo" src={`${import.meta.env.BASE_URL}${src}`} alt={alt} width={width} height={height} loading={loading} decoding="async" onError={() => setFailed(true)} />;
}
