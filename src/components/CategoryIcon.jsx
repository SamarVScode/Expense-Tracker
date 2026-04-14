import { getCategoryMeta } from "../constants/categories";

/**
 * Renders an inline SVG icon for a given category value.
 * Works by injecting the SVG string (all category icons are trusted internal SVG).
 */
export default function CategoryIcon({ value, size = 16, style = {} }) {
  const meta = getCategoryMeta(value);
  return (
    <span
      className="cat-icon-wrap"
      style={{ width: size, height: size, display: "inline-flex", flexShrink: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: meta.icon }}
    />
  );
}
