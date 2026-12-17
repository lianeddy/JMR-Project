import { useState } from "react";

/** Image with a paper-2 placeholder, explicit dimensions (no layout shift) and a fade-in on load. */
export default function Img({ className = "", onLoad, ...props }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      {...props}
      ref={(el) => { if (el?.complete && el.naturalWidth && !loaded) setLoaded(true); }}
      className={`img-fade ${loaded ? "is-loaded" : ""} ${className}`}
      decoding="async"
      onLoad={(e) => { setLoaded(true); onLoad?.(e); }}
    />
  );
}
