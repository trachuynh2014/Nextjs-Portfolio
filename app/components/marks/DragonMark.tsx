interface DragonMarkProps {
  className?: string;
  size?: number;
}

/**
 * The site's one signature mark: a single continuous-stroke serpent/dragon.
 * Used exactly twice — the nav wordmark and the footer echo. Not reused
 * anywhere else in the page body.
 */
const DragonMark: React.FC<DragonMarkProps> = ({ className, size = 28 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 84"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10,70 C22,58 6,44 20,32 C32,22 30,42 46,36 C58,31.5 52,16 66,14 C76,12.6 84,18 80,26 C77,32 68,28 64,32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M80,26 L90,16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M80,26 L91,27"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="73" cy="21" r="1.6" fill="currentColor" />
    </svg>
  );
};

export default DragonMark;
