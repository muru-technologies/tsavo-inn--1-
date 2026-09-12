import React, { useState } from 'react';

export interface NextImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  fallbackSrc?: string;
}

export const NextImage: React.FC<NextImageProps> = ({
  src,
  alt,
  fill,
  width,
  height,
  priority = false,
  className = '',
  fallbackSrc,
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    } else if (imgSrc.startsWith('/images/')) {
      // Fallback to original online asset if local is missing
      const fileName = imgSrc.replace('/images/', '');
      const onlineFallbackMap: Record<string, string> = {
        'logo.png': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/TsavoInn-Logo-final-by-Muru-1.png',
        'hero-aerial.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0856.jpg',
        'pool-main.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0883.jpg',
        'pool-aerial.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0880.jpg',
        'conference.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0928.jpg',
        'restaurant-dining.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0940.jpg',
        'terrace-veranda.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0921.jpg',
        'gardens-driveway.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0859.jpg',
        'hotel-cottages.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0891.jpg',
        'hotel-grounds.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/DJI_0919.jpg',
        'reception-property.jpg': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/tsavo-inn.jpg',
        'room-deluxe-family.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-9.webp',
        'room-exclusive-deluxe.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-2.webp',
        'room-double-suite.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-8.webp',
        'room-signature-suite.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-3.webp',
        'room-cottage-bed.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-7.webp',
        'room-suite-interior.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed-6.webp',
        'room-interior-detail.webp': 'https://tsavoinn.co.ke/wp-content/uploads/2026/06/unnamed.webp',
      };
      if (onlineFallbackMap[fileName]) {
        setImgSrc(onlineFallbackMap[fileName]);
      }
    }
  };

  const style: React.CSSProperties = fill
    ? {
        position: 'absolute',
        height: '100%',
        width: '100%',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        objectFit: 'cover',
      }
    : {};

  return (
    <img
      src={imgSrc}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
      onLoad={() => setLoaded(true)}
      style={style}
      className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...rest}
    />
  );
};

export default NextImage;
