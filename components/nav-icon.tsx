type Props = {
  /** Path in /public, e.g. "/icons/home.svg" */
  src: string;
  className?: string;
};

/**
 * Renders an SVG file as a mask so it takes the current text color,
 * which lets the icon switch color with the active/inactive tab.
 */
export default function NavIcon({ src, className = "" }: Props) {
  const mask = `url(${src}) center / contain no-repeat`;
  return (
    <span
      aria-hidden
      className={`block bg-current ${className}`}
      style={{ mask, WebkitMask: mask }}
    />
  );
}
