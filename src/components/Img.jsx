import { useState } from "react";

// <img> that falls back to a placeholder if the primary src fails to load.
// Lets us reference local brand photos in /public/images that may not be
// present yet, without ever showing a broken image.
export default function Img({ src, fallback, alt = "", className = "", loading = "lazy", onClick }) {
  const [current, setCurrent] = useState(src || fallback);
  return (
    <img
      src={current}
      alt={alt}
      loading={loading}
      onClick={onClick}
      onError={() => { if (fallback && current !== fallback) setCurrent(fallback); }}
      className={className}
    />
  );
}
