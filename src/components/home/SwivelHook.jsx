const curve = "M48 72c0-13-21-13-21 5v10q0 12 13 12t13-12V76";

export function SwivelConnector() {
  return (
    <span className="pass-swivel-connector" aria-hidden="true">
      <svg viewBox="0 0 80 60" fill="none">
        <defs>
          <linearGradient id="pass-brass">
            <stop stopColor="#5b3827" /><stop offset=".08" stopColor="#ffdfa2" />
            <stop offset=".23" stopColor="#ac724b" /><stop offset=".48" stopColor="#ffe4af" />
            <stop offset=".63" stopColor="#fff4d7" /><stop offset=".84" stopColor="#995a33" />
            <stop offset=".96" stopColor="#f4c387" /><stop offset="1" stopColor="#794d31" />
          </linearGradient>
          <linearGradient id="pass-rim" x2=".35" y2="1">
            <stop stopColor="#fff6cf" /><stop offset=".3" stopColor="#ae6e40" />
            <stop offset=".52" stopColor="#ffe5b0" /><stop offset=".78" stopColor="#865035" />
            <stop offset="1" stopColor="#fae0ad" />
          </linearGradient>
        </defs>
        <rect x="31" y="51" width="18" height="9" rx="4" fill="url(#pass-brass)" />
        <ellipse cx="40" cy="54" rx="11" ry="3" fill="url(#pass-rim)" />
        <g fill="url(#pass-brass)">
          <rect x="26" y="47" width="28" height="9" rx="3" />
          <rect x="14" y="23" width="52" height="24" rx="5" stroke="url(#pass-rim)" strokeWidth="2" />
        </g>
        <path d="M16 28H64M16 42H64" stroke="#582e16" opacity=".45" />
        <rect x="20" y="1" width="40" height="34" rx="5" fill="#511328" />
        <path d="M23 1v29h34V1" stroke="#d59970" strokeDasharray="3 2" />
        <circle cx="40" cy="17" r="8" fill="url(#pass-rim)" stroke="#311417" />
        <circle cx="40" cy="17" r="5" fill="url(#pass-brass)" />
      </svg>
    </span>
  );
}

function HookFace({ side }) {
  const brass = `hook-brass-${side}`;
  const rim = `hook-rim-${side}`;

  return (
    <svg className={side} viewBox="0 0 80 104" fill="none">
      <defs>
        <linearGradient id={brass}>
          <stop stopColor="#5b3827" /><stop offset=".08" stopColor="#ffdfa2" />
          <stop offset=".23" stopColor="#ac724b" /><stop offset=".48" stopColor="#ffe4af" />
          <stop offset=".63" stopColor="#fff4d7" /><stop offset=".84" stopColor="#995a33" />
          <stop offset=".96" stopColor="#f4c387" /><stop offset="1" stopColor="#794d31" />
        </linearGradient>
        <linearGradient id={rim} x2=".35" y2="1">
          <stop stopColor="#fff6cf" /><stop offset=".3" stopColor="#ae6e40" />
          <stop offset=".52" stopColor="#ffe5b0" /><stop offset=".78" stopColor="#865035" />
          <stop offset="1" stopColor="#fae0ad" />
        </linearGradient>
      </defs>
      <path d="M35 53h10v12H35z" fill={`url(#${brass})`} />
      <path d={curve} stroke="#46281c" strokeWidth="10" />
      <path d={curve} stroke={`url(#${rim})`} strokeWidth="8" />
      <path d="M52 86L46 68" stroke={`url(#${brass})`} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

// The hook shares the turn transform with the card. Its side stays visible edge-on.
export default function SwivelHook() {
  return (
    <span className="pass-hook" aria-hidden="true">
      <HookFace side="pass-hook-front" />
      <HookFace side="pass-hook-back" />
      <span className="pass-hook-edge" />
    </span>
  );
}
