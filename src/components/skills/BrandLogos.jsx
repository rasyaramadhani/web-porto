export function FigmaLogo() {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true">
      <path fill="#f24e1e" d="M15 0H10a5 5 0 0 0 0 10h5Z" />
      <path fill="#ff7262" d="M15 0h5a5 5 0 0 1 0 10h-5Z" />
      <path fill="#a259ff" d="M15 10H10a5 5 0 0 0 0 10h5Z" />
      <circle fill="#1abcfe" cx="20" cy="15" r="5" />
      <path fill="#0acf83" d="M15 20H10a5 5 0 1 0 5 5Z" />
    </svg>
  );
}

export function PythonLogo({ color }) {
  const snake = "M12 1Q6 1 6 4.5V6h6v1H4Q1 7 1 12t3 5h1v-2a3.5 3.5 0 0 1 3.5-3.5h7A2.5 2.5 0 0 0 18 9V4.5Q18 1 12 1ZM9 3a1 1 0 1 1 0 2 1 1 0 1 1 0-2";
  return (
    <svg viewBox="0 0 24 24" fillRule="evenodd" aria-hidden="true">
      <path fill={color} d={snake} />
      <path fill="#ffde57" transform="rotate(180 12 12)" d={snake} />
    </svg>
  );
}

// Original document and monogram symbols for the portfolio.
function OfficeDocument({ color, sheet }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path fill={color} d="M7 1h15l7 7v21a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z" />
      <path fill="white" opacity=".5" d="M21 1v8h8Z" />
      <path stroke="white" opacity=".65" strokeWidth="1.4" d={sheet ? "M18 14h9m-9 5h9m-9 5h9m-4-12v15" : "M18 14h9m-9 5h9m-9 5h7"} />
      <rect y="7" width="20" height="20" rx="4" fill={color} />
      <rect y="7" width="20" height="20" rx="4" opacity=".28" />
      <path stroke="white" fill="none" strokeWidth="2.4" d={sheet ? "M6 11l8 12m0-12L6 23" : "M3 11l3 11h1l3-8 3 8h1l3-11"} />
    </svg>
  );
}

export function WordLogo(props) { return <OfficeDocument {...props} />; }
export function ExcelLogo(props) { return <OfficeDocument {...props} sheet />; }

export function CanvaLogo({ color }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill={color} />
      <path fill="#7646ee" opacity=".74" d="M1 21Q17 26 29 7A16 16 0 0 1 1 21" />
      <path fill="none" stroke="white" strokeLinecap="round" strokeWidth="3"
        d="M21 12c5-9-6-9-11 2-5 12 3 16 12 6" />
    </svg>
  );
}

export function PhotoshopLogo({ color }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" stroke={color} fill="#061c36" />
      <path fill="none" stroke={color} strokeWidth="2.8"
        d="M7 24V9h5a4.5 4.5 0 0 1 0 9H7m19-4c-7-3-9 2-4 4s4 7-4 4" />
    </svg>
  );
}
