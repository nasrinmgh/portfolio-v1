/**
 * Static poster of EM-01.
 *
 * Shown while the WebGL companion boots, when WebGL is unavailable, and for
 * visitors who prefer reduced motion (the poster never animates).
 */
export default function RobotPoster({ hidden = false }) {
  return (
    <span className="robot-poster" data-hidden={hidden ? 'true' : 'false'} aria-hidden="true">
      <svg viewBox="0 0 360 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="rp-halo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(180 196) rotate(90) scale(176 150)">
            <stop stopColor="#4f7dff" stopOpacity="0.22" />
            <stop offset="0.55" stopColor="#4f7dff" stopOpacity="0.07" />
            <stop offset="1" stopColor="#4f7dff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rp-shell" x1="80" y1="70" x2="270" y2="360" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#e6eaf1" />
            <stop offset="1" stopColor="#c4ccd9" />
          </linearGradient>
          <linearGradient id="rp-dark" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#2c3747" />
            <stop offset="1" stopColor="#121821" />
          </linearGradient>
          <linearGradient id="rp-visor" x1="110" y1="112" x2="236" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1c2634" />
            <stop offset="0.42" stopColor="#080c13" />
            <stop offset="1" stopColor="#03050a" />
          </linearGradient>
          <linearGradient id="rp-eye" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#eef4ff" />
            <stop offset="1" stopColor="#8db2ff" />
          </linearGradient>
          <linearGradient id="rp-accent" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#6b94ff" />
            <stop offset="1" stopColor="#2451e6" />
          </linearGradient>
          <filter id="rp-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="rp-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        {/* Ambient halo */}
        <ellipse cx="180" cy="196" rx="150" ry="176" fill="url(#rp-halo)" />

        {/* Hover glow under the companion */}
        <ellipse cx="180" cy="374" rx="62" ry="10" fill="#4f7dff" opacity="0.22" filter="url(#rp-soft)" />
        <ellipse cx="180" cy="374" rx="66" ry="11" stroke="#4f7dff" strokeOpacity="0.28" />
        <ellipse cx="180" cy="374" rx="40" ry="6.5" stroke="#6b94ff" strokeOpacity="0.55" />

        {/* Antenna */}
        <path d="M207 76 L215 43" stroke="#1a222e" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="217" cy="38" r="15" fill="#6b9bff" opacity="0.22" filter="url(#rp-glow)" />
        <circle cx="217" cy="38" r="8" fill="url(#rp-eye)" />
        <rect x="198" y="70" width="18" height="15" rx="5" fill="url(#rp-dark)" />

        {/* Ear modules */}
        <rect x="62" y="128" width="27" height="56" rx="13.5" fill="url(#rp-dark)" />
        <rect x="59" y="147" width="8" height="18" rx="4" fill="url(#rp-accent)" />
        <rect x="271" y="128" width="27" height="56" rx="13.5" fill="url(#rp-dark)" />
        <rect x="293" y="147" width="8" height="18" rx="4" fill="url(#rp-accent)" />

        {/* Head shell */}
        <rect x="82" y="84" width="196" height="140" rx="50" fill="url(#rp-shell)" stroke="#0f1720" strokeOpacity="0.1" />
        <path d="M112 112 C124 98 144 94 162 94" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.85" />

        {/* Visor */}
        <rect x="104" y="110" width="152" height="88" rx="38" fill="url(#rp-visor)" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2" />
        <path d="M124 126 C142 114 184 112 214 118" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.14" />

        {/* Eyes */}
        <g filter="url(#rp-glow)">
          <rect x="136" y="131" width="20" height="43" rx="10" fill="url(#rp-eye)" />
          <rect x="204" y="131" width="20" height="43" rx="10" fill="url(#rp-eye)" />
        </g>
        <circle cx="142" cy="142" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="210" cy="142" r="3" fill="#ffffff" opacity="0.9" />

        {/* Neck */}
        <rect x="160" y="218" width="40" height="22" rx="7" fill="url(#rp-dark)" />

        {/* Arms (right arm mirrors the left) */}
        <g>
          <rect x="99" y="252" width="29" height="66" rx="14.5" fill="url(#rp-dark)" transform="rotate(15 120 260)" />
          <rect x="64" y="298" width="30" height="58" rx="15" fill="url(#rp-shell)" stroke="#0f1720" strokeOpacity="0.1" transform="rotate(8 88 304)" />
          <rect x="73" y="300" width="12" height="7" rx="3.5" fill="url(#rp-accent)" transform="rotate(8 88 304)" />
          <circle cx="82" cy="357" r="17" fill="url(#rp-shell)" stroke="#0f1720" strokeOpacity="0.1" />
          <circle cx="86" cy="352" r="3.4" fill="#a9c4ff" />
        </g>
        <g transform="translate(360 0) scale(-1 1)">
          <rect x="99" y="252" width="29" height="66" rx="14.5" fill="url(#rp-dark)" transform="rotate(15 120 260)" />
          <rect x="64" y="298" width="30" height="58" rx="15" fill="url(#rp-shell)" stroke="#0f1720" strokeOpacity="0.1" transform="rotate(8 88 304)" />
          <rect x="73" y="300" width="12" height="7" rx="3.5" fill="url(#rp-accent)" transform="rotate(8 88 304)" />
          <circle cx="82" cy="357" r="17" fill="url(#rp-shell)" stroke="#0f1720" strokeOpacity="0.1" />
          <circle cx="86" cy="352" r="3.4" fill="#a9c4ff" />
        </g>

        {/* Torso */}
        <rect x="114" y="236" width="132" height="108" rx="38" fill="url(#rp-shell)" stroke="#0f1720" strokeOpacity="0.1" />
        <rect x="166" y="236" width="28" height="5" rx="2.5" fill="url(#rp-accent)" />
        <path d="M132 326 H228" stroke="#0f1720" strokeOpacity="0.08" strokeWidth="2" />

        {/* Chest plate */}
        <rect x="148" y="266" width="64" height="40" rx="14" fill="url(#rp-dark)" />
        <rect x="160" y="284" width="24" height="6" rx="3" fill="url(#rp-accent)" filter="url(#rp-glow)" />
        <circle cx="201" cy="287" r="3.5" fill="#c7d8ff" />
        <rect x="160" y="296" width="12" height="2.5" rx="1.25" fill="#ffffff" opacity="0.22" />

        {/* Thruster nozzle */}
        <rect x="161" y="340" width="38" height="12" rx="6" fill="url(#rp-dark)" />
      </svg>
    </span>
  );
}
