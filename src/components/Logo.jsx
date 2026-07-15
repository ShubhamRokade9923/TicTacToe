export default function Logo() {
  return (
    <svg
      className="app-logo"
      viewBox="0 0 40 40"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="36" height="36" rx="6" fill="#3d3a2c" />
      <line x1="14" y1="4" x2="14" y2="36" stroke="#aca788" strokeWidth="2" />
      <line x1="26" y1="4" x2="26" y2="36" stroke="#aca788" strokeWidth="2" />
      <line x1="4" y1="14" x2="36" y2="14" stroke="#aca788" strokeWidth="2" />
      <line x1="4" y1="26" x2="36" y2="26" stroke="#aca788" strokeWidth="2" />
      <text x="8" y="12" fill="#ff6b6b" fontSize="9" fontFamily="Caprasimo, cursive" fontWeight="bold">
        X
      </text>
      <text x="29" y="35" fill="#4ecdc4" fontSize="9" fontFamily="Caprasimo, cursive" fontWeight="bold">
        O
      </text>
    </svg>
  );
}
