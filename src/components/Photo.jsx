import { useCallback, useState } from 'react';
import Skeleton from './Skeleton';
import { photoUrl } from '../utils/images';

export default function Photo(props) {
  return <PhotoFrame key={props.src} {...props} />;
}

function PhotoFrame({ src, alt, loading = 'lazy', width = 1200, height = 800, className = '', priority, style, fallback }) {
  const [status, setStatus] = useState('loading');
  const checkCached = useCallback(image => {
    if (image?.complete) setStatus(image.naturalWidth ? 'ready' : 'failed');
  }, []);

  return (
    <span className={`image-frame ${className}`.trim()} style={style} data-image-state={status}>
      {status === 'loading' && <Skeleton />}
      {status === 'failed' ? (
        <span className="image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt || undefined}>
          {fallback}
        </span>
      ) : (
        <img
          ref={checkCached}
          className="photo"
          src={photoUrl(src)}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={priority}
          decoding="async"
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('failed')}
        />
      )}
    </span>
  );
}
