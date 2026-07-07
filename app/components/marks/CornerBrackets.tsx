interface CornerBracketsProps {
  className?: string;
}

const cornerBase = "absolute w-3.5 h-3.5 border-current";

/**
 * Blueprint-style corner registration marks. Purely decorative overlay —
 * drop inside a `relative` container alongside its real content, and set
 * `color` via a `text-*` class on the same element (uses currentColor
 * rather than a fixed token) so it works both in theme-aware containers
 * and fixed-palette ones like the About terminal mock. Reinforces the
 * "technical schematic" read the grid background and Metatron's Cube are
 * already going for, without introducing a new visual language.
 */
const CornerBrackets: React.FC<CornerBracketsProps> = ({ className }) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 text-gold-dim ${
        className ?? ""
      }`}
      aria-hidden="true"
    >
      <span className={`${cornerBase} top-2 left-2 border-t border-l`} />
      <span className={`${cornerBase} top-2 right-2 border-t border-r`} />
      <span className={`${cornerBase} bottom-2 left-2 border-b border-l`} />
      <span className={`${cornerBase} bottom-2 right-2 border-b border-r`} />
    </div>
  );
};

export default CornerBrackets;
