import { useEffect, useRef, useState } from "react";

/**
 * Shared by the three amenities sections: an image that shows a soft pulse while loading,
 * then fades in. No custom CSS needed.
 */
export function AmenityPic({
  src,
  alt,
  pos = "center",
  className = "absolute inset-0",
  imgClass = "",
  eager = false,
}: {
  src: string;
  alt: string;
  pos?: string;
  className?: string;
  imgClass?: string;
  eager?: boolean;
}) {
  const [ok, setOk] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setOk(true);
  }, []);

  return (
    <div className={`${className} overflow-hidden bg-muted`}>
      {!ok && <span className="absolute inset-0 animate-pulse bg-foreground/5" aria-hidden="true" />}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onLoad={() => setOk(true)}
        onError={() => setOk(true)}
        style={{ objectPosition: pos }}
        className={`size-full object-cover transition-[opacity,transform] duration-700 ease-out ${ok ? "opacity-100" : "opacity-0"} ${imgClass}`}
      />
    </div>
  );
}