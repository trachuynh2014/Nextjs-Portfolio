interface MotifConnectorProps {
  className?: string;
}

/**
 * The connector between Work case-study cards, drawn as a data bus:
 * hairlines running into a small square–chevron–square tap in the middle,
 * like a signal path between two components on a schematic. Built from
 * flex hairlines plus one fixed-size SVG so nothing stretches (the old
 * full-width SVG used preserveAspectRatio="none", which distorted its
 * dots into ellipses).
 */
const MotifConnector: React.FC<MotifConnectorProps> = ({ className }) => {
  return (
    <div
      className={`flex items-center gap-3 ${className ?? ""}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-current opacity-50" />
      <svg
        width="64"
        height="10"
        viewBox="0 0 64 10"
        fill="none"
        className="shrink-0"
      >
        <rect x="1" y="2" width="6" height="6" stroke="currentColor" />
        <path
          d="M18 1.5 L22 5 L18 8.5 M30 1.5 L34 5 L30 8.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="40"
          y1="5"
          x2="54"
          y2="5"
          stroke="currentColor"
          strokeDasharray="2 3"
        />
        <rect x="57" y="2" width="6" height="6" stroke="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-50" />
    </div>
  );
};

export default MotifConnector;
