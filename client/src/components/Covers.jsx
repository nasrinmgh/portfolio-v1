/**
 * Hand-coded SVG cover art for each project.
 * They are decorative (aria-hidden) and scale to fill the card cover area.
 *
 * To use a real screenshot instead, drop the file in client/public/covers/ and
 * add "image": "/covers/<file>" to that project in server/data/projects.json.
 * When "image" is set it is shown on the card and in the modal, and the SVG
 * below acts as the fallback for projects without one.
 */
const display = "'Space Grotesk', 'Inter', system-ui, sans-serif";
const body = "'Inter', system-ui, sans-serif";
const mono = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

const svgProps = {
  viewBox: '0 0 640 400',
  preserveAspectRatio: 'xMidYMid slice',
  className: 'cover-svg',
  'aria-hidden': 'true',
  focusable: 'false',
};

/* 1 — Queueless */
function Queueless() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="q-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EAF2FF" />
          <stop offset="1" stopColor="#CCDEFF" />
        </linearGradient>
        <linearGradient id="q-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="q-phone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16243F" />
          <stop offset="1" stopColor="#0B1426" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#q-bg)" />
      <circle cx="566" cy="66" r="118" fill="#fff" opacity=".38" />
      <circle cx="52" cy="372" r="110" fill="#fff" opacity=".32" />

      {/* Tickets waiting on the left */}
      <rect x="52" y="132" width="160" height="48" rx="14" fill="#fff" opacity=".6" />
      <rect x="42" y="110" width="160" height="48" rx="14" fill="#fff" opacity=".82" />
      <rect x="32" y="86" width="160" height="52" rx="14" fill="#fff" />
      <circle cx="57" cy="112" r="13" fill="url(#q-accent)" />
      <text x="57" y="116.5" textAnchor="middle" fontFamily={body} fontWeight="700" fontSize="11" fill="#fff">A-15</text>
      <rect x="80" y="103" width="76" height="7" rx="3.5" fill="#1E293B" />
      <rect x="80" y="116" width="50" height="6" rx="3" fill="#B6C4DB" />
      <path d="M192 112 H 262" stroke="#7FA3E6" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" fill="none" />
      <rect x="60" y="276" width="126" height="42" rx="13" fill="#fff" opacity=".85" />
      <circle cx="82" cy="297" r="10" fill="#DBEAFE" />
      <circle cx="82" cy="297" r="4" fill="#2563EB" />
      <rect x="100" y="289" width="62" height="6" rx="3" fill="#1E293B" />
      <rect x="100" y="301" width="42" height="5" rx="2.5" fill="#B6C4DB" />

      {/* Phone */}
      <rect x="252" y="42" width="160" height="370" rx="34" fill="#1D4ED8" opacity=".12" />
      <rect x="246" y="32" width="152" height="372" rx="32" fill="url(#q-phone)" />
      <rect x="257" y="47" width="130" height="342" rx="20" fill="#F8FBFF" />
      <rect x="298" y="55" width="48" height="5" rx="2.5" fill="#16243F" />
      <text x="273" y="92" fontFamily={body} fontWeight="600" fontSize="8.5" letterSpacing="1.4" fill="#7C8BA3">NOW SERVING</text>
      <text x="272" y="128" fontFamily={display} fontWeight="700" fontSize="36" letterSpacing="-1" fill="#1D4ED8">A-12</text>
      <circle cx="368" cy="108" r="9" fill="#DCFCE7" />
      <circle cx="368" cy="108" r="4" fill="#22C55E" />
      <line x1="273" y1="146" x2="371" y2="146" stroke="#E3EAF5" strokeWidth="1.5" />
      <text x="273" y="170" fontFamily={body} fontWeight="600" fontSize="8.5" letterSpacing="1.4" fill="#7C8BA3">YOUR TICKET</text>
      <text x="272" y="196" fontFamily={display} fontWeight="700" fontSize="25" fill="#0F172A">A-18</text>
      <text x="273" y="216" fontFamily={body} fontSize="10" fill="#64748B">6 people ahead · ~8 min</text>
      <rect x="273" y="232" width="98" height="8" rx="4" fill="#E3EAF5" />
      <rect x="273" y="232" width="62" height="8" rx="4" fill="url(#q-accent)" />
      <circle cx="280" cy="262" r="5" fill="#2563EB" />
      <circle cx="294" cy="262" r="5" fill="#2563EB" />
      <circle cx="308" cy="262" r="5" fill="#93C5FD" />
      <circle cx="322" cy="262" r="5" fill="#DBEAFE" />
      <circle cx="336" cy="262" r="5" fill="#DBEAFE" />
      <rect x="273" y="332" width="98" height="34" rx="12" fill="#0F172A" />
      <text x="322" y="353" textAnchor="middle" fontFamily={body} fontWeight="600" fontSize="10.5" fill="#fff">View queue</text>

      {/* Notification card */}
      <rect x="434" y="90" width="166" height="84" rx="16" fill="#1D4ED8" opacity=".1" />
      <rect x="430" y="84" width="166" height="84" rx="16" fill="#fff" />
      <circle cx="456" cy="114" r="13" fill="#DCFCE7" />
      <path d="M450 114 l4 4 8 -8" fill="none" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="478" y="110" fontFamily={body} fontWeight="700" fontSize="13" fill="#0F172A">It&apos;s your turn!</text>
      <text x="478" y="128" fontFamily={body} fontSize="11" fill="#64748B">Head to counter 2</text>
      <rect x="446" y="140" width="40" height="16" rx="8" fill="#EFF6FF" />
      <text x="466" y="151.5" textAnchor="middle" fontFamily={body} fontWeight="600" fontSize="8.5" fill="#2563EB">now</text>

      <rect x="452" y="196" width="142" height="46" rx="13" fill="#fff" opacity=".8" />
      <circle cx="474" cy="219" r="9" fill="#DBEAFE" />
      <circle cx="474" cy="219" r="3.5" fill="#2563EB" />
      <text x="490" y="223" fontFamily={body} fontWeight="500" fontSize="11" fill="#334155">2 counters open</text>
    </svg>
  );
}

/* 2 — Notion Lite */
function NotionLite() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="n-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3EFFF" />
          <stop offset="1" stopColor="#DFD4FF" />
        </linearGradient>
        <clipPath id="n-clip">
          <rect x="68" y="50" width="504" height="296" rx="18" />
        </clipPath>
      </defs>
      <rect width="640" height="400" fill="url(#n-bg)" />
      <circle cx="70" cy="60" r="110" fill="#fff" opacity=".35" />
      <circle cx="590" cy="356" r="120" fill="#fff" opacity=".3" />

      <rect x="74" y="60" width="504" height="296" rx="18" fill="#5B3FD6" opacity=".14" />
      <g clipPath="url(#n-clip)">
        <rect x="68" y="50" width="504" height="296" fill="#fff" />
        <rect x="68" y="50" width="504" height="38" fill="#FBFAFF" />
        <circle cx="92" cy="69" r="5" fill="#FCA5A5" />
        <circle cx="108" cy="69" r="5" fill="#FCD34D" />
        <circle cx="124" cy="69" r="5" fill="#86EFAC" />
        <line x1="68" y1="88" x2="572" y2="88" stroke="#EFEAFC" strokeWidth="1.5" />
        {/* sidebar */}
        <rect x="68" y="88" width="140" height="258" fill="#F8F6FF" />
        <line x1="208" y1="88" x2="208" y2="346" stroke="#EFEAFC" strokeWidth="1.5" />
        <rect x="86" y="108" width="14" height="14" rx="4" fill="#6D4AE0" />
        <rect x="108" y="111" width="62" height="8" rx="4" fill="#241C4F" />
        <rect x="80" y="136" width="116" height="28" rx="8" fill="#ECE5FF" />
        <rect x="90" y="145" width="10" height="10" rx="3" fill="#6D4AE0" />
        <rect x="108" y="147" width="56" height="6" rx="3" fill="#3B2A7A" />
        {[176, 204, 232].map((y, i) => (
          <g key={y}>
            <rect x="90" y={y} width="10" height="10" rx="3" fill="#C4B8E8" />
            <rect x="108" y={y + 1.5} width={[44, 52, 36][i]} height="6" rx="3" fill="#A99BD0" />
          </g>
        ))}
        <rect x="80" y="304" width="116" height="28" rx="14" fill="#F1ECFF" />
        <path d="M96 318 h8 M100 314 v8" stroke="#6D4AE0" strokeWidth="2" strokeLinecap="round" />
        <rect x="112" y="315" width="46" height="6" rx="3" fill="#6D4AE0" opacity=".7" />
      </g>
      <rect x="68" y="50" width="504" height="296" rx="18" fill="none" stroke="#D9CEF7" strokeWidth="1.5" />

      {/* page content */}
      <text x="236" y="130" fontFamily={display} fontWeight="700" fontSize="21" letterSpacing="-.4" fill="#1E1B4B">My workspace</text>
      <rect x="236" y="146" width="186" height="13" rx="4" fill="#1E1B4B" />
      <rect x="236" y="172" width="288" height="8" rx="4" fill="#DBD3EF" />
      <rect x="236" y="188" width="244" height="8" rx="4" fill="#DBD3EF" />
      <rect x="236" y="204" width="266" height="8" rx="4" fill="#DBD3EF" />
      {/* to-do rows */}
      <rect x="236" y="232" width="16" height="16" rx="5" fill="#6D4AE0" />
      <path d="M240 240 l3 3 6 -6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="262" y="236" width="194" height="8" rx="4" fill="#3B2A7A" opacity=".78" />
      <rect x="236" y="262" width="16" height="16" rx="5" fill="#fff" stroke="#C9BCF0" strokeWidth="1.8" />
      <rect x="262" y="266" width="150" height="8" rx="4" fill="#CFC5E8" />
      {/* callout */}
      <rect x="236" y="296" width="296" height="38" rx="10" fill="#F5F2FF" />
      <rect x="236" y="296" width="4" rx="2" height="38" fill="#6D4AE0" />
      <circle cx="262" cy="315" r="7" fill="#FBBF24" />
      <rect x="278" y="307" width="196" height="7" rx="3.5" fill="#8C7BC4" />
      <rect x="278" y="320" width="142" height="7" rx="3.5" fill="#C9BEE6" />

      {/* floating add button + cursor */}
      <circle cx="552" cy="74" r="24" fill="#6D4AE0" />
      <path d="M552 64 v20 M542 74 h20" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <g transform="translate(500 244)">
        <path d="M0 0 l5 23 5 -8 9 -3 z" fill="#1E1B4B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="14" y="18" width="56" height="22" rx="8" fill="#6D4AE0" />
        <text x="42" y="33" textAnchor="middle" fontFamily={body} fontWeight="600" fontSize="10.5" fill="#fff">Elena</text>
      </g>
    </svg>
  );
}

/* 3 — Phone Backend */
function PhoneBackend() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="pb-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E6F9F5" />
          <stop offset="1" stopColor="#C6EDE5" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#pb-bg)" />
      <circle cx="600" cy="350" r="130" fill="#fff" opacity=".32" />
      <circle cx="40" cy="50" r="90" fill="#fff" opacity=".3" />

      {/* terminal */}
      <rect x="56" y="70" width="372" height="274" rx="18" fill="#0D9488" opacity=".16" />
      <rect x="50" y="62" width="372" height="274" rx="18" fill="#0B1F1D" />
      <line x1="50" y1="98" x2="422" y2="98" stroke="#1C3836" strokeWidth="1.5" />
      <circle cx="74" cy="80" r="5" fill="#F87171" />
      <circle cx="92" cy="80" r="5" fill="#FBBF24" />
      <circle cx="110" cy="80" r="5" fill="#34D399" />
      <text x="132" y="84" fontFamily={mono} fontSize="10.5" fill="#7FB8B0">phone-backend  —  api</text>

      <g fontFamily={mono} fontSize="10.5">
        <text x="76" y="128" fill="#5EEAD4" fontWeight="600">GET</text>
        <text x="104" y="128" fill="#E6FFFA">/api/phones</text>
        <rect x="302" y="115" width="56" height="19" rx="9.5" fill="#0F766E" />
        <text x="330" y="128.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#99F6E4">200 OK</text>

        <text x="76" y="158" fill="#5EEAD4" fontWeight="600">POST</text>
        <text x="112" y="158" fill="#E6FFFA">/api/orders</text>
        <rect x="302" y="145" width="56" height="19" rx="9.5" fill="#064E3B" />
        <text x="330" y="158.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#6EE7B7">201</text>

        <text x="76" y="188" fill="#5EEAD4" fontWeight="600">GET</text>
        <text x="104" y="188" fill="#E6FFFA">/api/phones/12</text>
        <rect x="302" y="175" width="56" height="19" rx="9.5" fill="#0F766E" />
        <text x="330" y="188.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#99F6E4">200 OK</text>

        <text x="76" y="218" fill="#5EEAD4" fontWeight="600">PUT</text>
        <text x="104" y="218" fill="#E6FFFA">/api/phones/12</text>
        <rect x="302" y="205" width="56" height="19" rx="9.5" fill="#0F766E" />
        <text x="330" y="218.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#99F6E4">200 OK</text>

        <text x="76" y="248" fill="#FCD34D" fontWeight="600">AUTH</text>
        <text x="112" y="248" fill="#94A3B8">Bearer ••••••••</text>
        <text x="302" y="248" fill="#86EFAC" fontSize="9.5">✓ verified</text>

        <text x="76" y="278" fill="#5EEAD4" fontWeight="600">GET</text>
        <text x="104" y="278" fill="#E6FFFA">/api/orders?user=7</text>
        <text x="76" y="312" fill="#34D399">›</text>
        <rect x="88" y="300" width="8" height="14" rx="1.5" fill="#5EEAD4" />
      </g>

      {/* phone product card */}
      <rect x="466" y="82" width="112" height="214" rx="24" fill="#0D9488" opacity=".18" />
      <rect x="456" y="68" width="112" height="214" rx="24" fill="#fff" stroke="#BFE7DF" strokeWidth="1.5" />
      <rect x="496" y="78" width="32" height="5" rx="2.5" fill="#D5EFE9" />
      <rect x="470" y="96" width="36" height="36" rx="10" fill="#E8F7F4" stroke="#BDE5DD" strokeWidth="1.5" />
      <circle cx="480" cy="106" r="6" fill="#5AA79B" />
      <circle cx="480" cy="121" r="4.5" fill="#8FCBC1" />
      <circle cx="495" cy="107" r="3" fill="#8FCBC1" />
      <rect x="470" y="144" width="58" height="8" rx="4" fill="#0F172A" />
      <rect x="470" y="158" width="40" height="6" rx="3" fill="#B9D8D2" />
      <text x="470" y="192" fontFamily={display} fontWeight="700" fontSize="20" fill="#0D9488">$499</text>
      <rect x="470" y="238" width="84" height="28" rx="14" fill="#0F172A" />
      <text x="512" y="256" textAnchor="middle" fontFamily={body} fontWeight="600" fontSize="9.5" fill="#fff">Add to cart</text>

      {/* floating pill */}
      <rect x="446" y="34" width="146" height="36" rx="18" fill="#0F766E" opacity=".16" />
      <rect x="442" y="30" width="146" height="36" rx="18" fill="#fff" />
      <circle cx="462" cy="48" r="6" fill="#14B8A6" />
      <text x="476" y="52" fontFamily={body} fontWeight="600" fontSize="11" fill="#115E59">REST API · Express</text>
    </svg>
  );
}

/* 4 — Weather App */
function WeatherApp() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="w-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E4F2FF" />
          <stop offset="1" stopColor="#FFF5E0" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#w-bg)" />
      <circle cx="468" cy="96" r="78" fill="#FDE68A" opacity=".55" />
      <circle cx="468" cy="96" r="46" fill="#FBBF24" />
      <circle cx="70" cy="370" r="90" fill="#fff" opacity=".35" />

      {/* main card */}
      <rect x="86" y="74" width="272" height="272" rx="24" fill="#3B82F6" opacity=".12" />
      <rect x="80" y="64" width="272" height="272" rx="24" fill="#fff" stroke="#D6E6F8" strokeWidth="1.5" />
      <text x="104" y="98" fontFamily={body} fontWeight="600" fontSize="11" letterSpacing=".4" fill="#64748B">Today · 14:00</text>
      <text x="102" y="170" fontFamily={display} fontWeight="700" fontSize="66" letterSpacing="-3" fill="#0F172A">24°</text>
      <text x="104" y="196" fontFamily={body} fontSize="11.5" fill="#64748B">Sunny · Feels like 26°</text>
      <line x1="104" y1="216" x2="328" y2="216" stroke="#E6EEF8" strokeWidth="1.5" />
      <text x="104" y="240" fontFamily={body} fontSize="9" fill="#94A3B8">HUMIDITY</text>
      <text x="104" y="259" fontFamily={body} fontWeight="600" fontSize="13.5" fill="#0F172A">42%</text>
      <text x="184" y="240" fontFamily={body} fontSize="9" fill="#94A3B8">WIND</text>
      <text x="184" y="259" fontFamily={body} fontWeight="600" fontSize="13.5" fill="#0F172A">8 km/h</text>
      <text x="264" y="240" fontFamily={body} fontSize="9" fill="#94A3B8">UV INDEX</text>
      <text x="264" y="259" fontFamily={body} fontWeight="600" fontSize="13.5" fill="#0F172A">6</text>

      {/* cloud overlapping the card */}
      <g>
        <circle cx="408" cy="158" r="26" fill="#BFDBFE" opacity=".55" />
        <circle cx="444" cy="146" r="32" fill="#BFDBFE" opacity=".55" />
        <rect x="404" y="152" width="84" height="34" rx="17" fill="#BFDBFE" opacity=".55" />
        <circle cx="402" cy="146" r="26" fill="#fff" />
        <circle cx="438" cy="132" r="34" fill="#fff" />
        <circle cx="476" cy="148" r="24" fill="#fff" />
        <rect x="396" y="142" width="84" height="36" rx="18" fill="#fff" />
      </g>

      {/* search pill */}
      <rect x="378" y="38" width="172" height="36" rx="18" fill="#3B82F6" opacity=".12" />
      <rect x="374" y="34" width="172" height="36" rx="18" fill="#fff" stroke="#D6E6F8" strokeWidth="1.5" />
      <circle cx="394" cy="51" r="5" fill="none" stroke="#64748B" strokeWidth="1.8" />
      <path d="M398 55 l4 4" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
      <text x="410" y="55" fontFamily={body} fontSize="11" fill="#94A3B8">Search city…</text>

      {/* forecast cards */}
      {[
        { x: 368, day: 'Mon', temp: '26°', icon: 'sun' },
        { x: 424, day: 'Tue', temp: '24°', icon: 'sun' },
        { x: 480, day: 'Wed', temp: '21°', icon: 'cloud' },
        { x: 536, day: 'Thu', temp: '19°', icon: 'rain' },
      ].map((d) => (
        <g key={d.day}>
          <rect x={d.x} y="236" width="46" height="100" rx="14" fill="#3B82F6" opacity=".1" />
          <rect x={d.x} y="232" width="46" height="100" rx="14" fill="#fff" stroke="#DCE9F7" strokeWidth="1.5" />
          <text x={d.x + 23} y="253" textAnchor="middle" fontFamily={body} fontWeight="500" fontSize="9.5" fill="#64748B">{d.day}</text>
          {d.icon === 'sun' && <circle cx={d.x + 23} cy="278" r="8" fill="#FBBF24" />}
          {d.icon === 'cloud' && (
            <g fill="#93C5FD">
              <circle cx={d.x + 18} cy="280" r="6" />
              <circle cx={d.x + 27} cy="278" r="7.5" />
              <rect x={d.x + 12} y="278" width="24" height="9" rx="4.5" />
            </g>
          )}
          {d.icon === 'cloud' && <circle cx={d.x + 31} cy="270" r="4.5" fill="#FBBF24" />}
          {d.icon === 'rain' && (
            <g>
              <circle cx={d.x + 18} cy="275" r="5.5" fill="#93C5FD" />
              <circle cx={d.x + 27} cy="273" r="7" fill="#93C5FD" />
              <rect x={d.x + 12} y="273" width="24" height="8" rx="4" fill="#60A5FA" />
              <path d={`M${d.x + 17} 286 l-2 5 M${d.x + 24} 286 l-2 5 M${d.x + 31} 286 l-2 5`} stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}
          <text x={d.x + 23} y="318" textAnchor="middle" fontFamily={body} fontWeight="600" fontSize="11.5" fill="#0F172A">{d.temp}</text>
        </g>
      ))}
    </svg>
  );
}

/* 5 — Northspan */
function Northspan() {
  return (
    <svg {...svgProps}>
      <defs>
        <pattern id="ns-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#DCD8D0" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#ECEAE5" />
      <rect width="640" height="400" fill="url(#ns-grid)" opacity=".7" />

      {/* building sketch */}
      <path d="M452 372 V72 L516 38 L580 72 V372" fill="#F6F4EF" stroke="#1F2933" strokeWidth="2" strokeLinejoin="round" />
      {[112, 150, 188, 226, 264, 302, 340].map((y) => (
        <line key={y} x1="452" y1={y} x2="580" y2={y} stroke="#CFCAC1" strokeWidth="1.5" />
      ))}
      {[484, 516, 548].map((x) => (
        <line key={x} x1={x} y1="72" x2={x} y2="372" stroke="#CFCAC1" strokeWidth="1.5" />
      ))}
      <line x1="516" y1="38" x2="516" y2="72" stroke="#1F2933" strokeWidth="2" />
      <rect x="452" y="240" width="128" height="12" fill="#E07A3F" opacity=".9" />
      <rect x="452" y="356" width="128" height="16" fill="#1F2933" opacity=".08" />

      {/* copy */}
      <rect x="50" y="74" width="28" height="4" rx="2" fill="#E07A3F" />
      <text x="88" y="79.5" fontFamily={body} fontWeight="600" fontSize="10.5" letterSpacing="2.2" fill="#6B7280">COMMERCIAL GENERAL CONTRACTOR</text>
      <text x="46" y="166" fontFamily={display} fontWeight="700" fontSize="68" letterSpacing="-2" fill="#1F2933">EXCEPTIONAL</text>
      <text x="46" y="234" fontFamily={display} fontWeight="700" fontSize="68" letterSpacing="-2" fill="#1F2933">PROJECTS</text>
      <rect x="356" y="188" width="16" height="16" rx="2" fill="#E07A3F" />
      <text x="50" y="268" fontFamily={display} fontWeight="500" fontSize="18" fill="#4B5563">Systems that hold.</text>

      {/* chips */}
      <g fontFamily={body} fontWeight="600" fontSize="9.5" letterSpacing=".6">
        <rect x="50" y="300" width="94" height="28" rx="14" fill="#1F2933" />
        <text x="97" y="318" textAnchor="middle" fill="#fff">BID INTAKE</text>
        <rect x="152" y="300" width="78" height="28" rx="14" fill="#1F2933" />
        <text x="191" y="318" textAnchor="middle" fill="#fff">RFI DESK</text>
        <rect x="238" y="300" width="94" height="28" rx="14" fill="#1F2933" />
        <text x="285" y="318" textAnchor="middle" fill="#fff">SITE WALKS</text>
        <rect x="340" y="300" width="82" height="28" rx="14" fill="#E07A3F" />
        <text x="381" y="318" textAnchor="middle" fill="#fff">EST. 2006</text>
      </g>
    </svg>
  );
}

/* 6 — Carousel Hero */
function CarouselHero() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="ch-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E5F0D6" />
          <stop offset="1" stopColor="#CDE1B8" />
        </linearGradient>
        <linearGradient id="ch-center" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#128A5A" />
          <stop offset="1" stopColor="#0A4A30" />
        </linearGradient>
        <linearGradient id="ch-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7DCB8" />
          <stop offset="1" stopColor="#EFC08A" />
        </linearGradient>
        <linearGradient id="ch-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C6E0F7" />
          <stop offset="1" stopColor="#9FC6EC" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#ch-bg)" />
      <circle cx="320" cy="240" r="210" fill="#fff" opacity=".18" />

      <text x="320" y="50" textAnchor="middle" fontFamily={display} fontWeight="700" fontSize="30" letterSpacing="-1" fill="#08482D">Captivate Crowds</text>
      <text x="320" y="78" textAnchor="middle" fontFamily={body} fontWeight="500" fontSize="17" fill="#2E6A4C">with Snackable Reels</text>

      {/* doodles */}
      <path d="M486 66 C 542 80 552 114 520 138" fill="none" stroke="#08482D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M520 138 l4 -12 M520 138 l-12 -3" fill="none" stroke="#08482D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M88 122 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#08482D" opacity=".45" />
      <path d="M556 176 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#08482D" opacity=".4" />

      {/* side arches (outer) */}
      <path d="M70 400 V280 a40 40 0 0 1 80 0 V400 Z" fill="#E7B5C6" />
      <path d="M490 400 V280 a40 40 0 0 1 80 0 V400 Z" fill="#CDBDF0" />
      {/* side arches (inner) */}
      <path d="M156 400 V238 a48 48 0 0 1 96 0 V400 Z" fill="url(#ch-left)" />
      <path d="M388 400 V238 a48 48 0 0 1 96 0 V400 Z" fill="url(#ch-right)" />
      {/* center arch */}
      <path d="M252 400 V208 a68 68 0 0 1 136 0 V400 Z" fill="url(#ch-center)" />

      {/* silhouettes */}
      <circle cx="204" cy="268" r="16" fill="#fff" opacity=".5" />
      <rect x="176" y="290" width="56" height="82" rx="28" fill="#fff" opacity=".28" />
      <circle cx="436" cy="268" r="16" fill="#fff" opacity=".55" />
      <rect x="408" y="290" width="56" height="82" rx="28" fill="#fff" opacity=".32" />
      <circle cx="320" cy="256" r="22" fill="#DAE7C7" opacity=".85" />
      <rect x="282" y="288" width="76" height="112" rx="38" fill="#DAE7C7" opacity=".3" />
      <circle cx="110" cy="318" r="11" fill="#fff" opacity=".55" />
      <circle cx="530" cy="318" r="11" fill="#fff" opacity=".6" />

      {/* play buttons */}
      {[
        [110, 350, 14, 6],
        [204, 350, 17, 7.5],
        [320, 344, 22, 10],
        [436, 350, 17, 7.5],
        [530, 350, 14, 6],
      ].map(([cx, cy, r, t]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r={r} fill="#fff" opacity=".35" />
          <path d={`M${cx - t * 0.45} ${cy - t} L${cx - t * 0.45} ${cy + t} L${cx + t} ${cy} Z`} fill="#fff" />
        </g>
      ))}
    </svg>
  );
}

/* 7 — Color Picker */
function ColorPicker() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="cp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1EA" />
          <stop offset="1" stopColor="#FFE1EC" />
        </linearGradient>
        <linearGradient id="cp-field" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE047" />
          <stop offset=".36" stopColor="#FB923C" />
          <stop offset=".68" stopColor="#EC4899" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#cp-bg)" />
      <circle cx="600" cy="60" r="100" fill="#fff" opacity=".4" />
      <circle cx="40" cy="350" r="90" fill="#fff" opacity=".35" />

      {/* swatch fan */}
      <g>
        <rect x="64" y="150" width="58" height="58" rx="14" fill="#10B981" transform="rotate(-14 93 179)" />
        <rect x="84" y="132" width="62" height="62" rx="15" fill="#F59E0B" transform="rotate(-5 115 163)" />
        <rect x="110" y="118" width="62" height="62" rx="15" fill="#3B82F6" transform="rotate(5 141 149)" />
        <rect x="138" y="112" width="64" height="64" rx="16" fill="#8B5CF6" transform="rotate(15 170 144)" />
      </g>

      {/* gradient field */}
      <rect x="252" y="98" width="212" height="212" rx="40" fill="#EC4899" opacity=".2" />
      <rect x="246" y="90" width="212" height="212" rx="40" fill="url(#cp-field)" stroke="#fff" strokeWidth="6" />
      <circle cx="352" cy="168" r="20" fill="#F472B6" opacity=".5" />
      <circle cx="352" cy="168" r="13" fill="#fff" stroke="#EC4899" strokeWidth="5" />

      {/* slider */}
      <rect x="246" y="326" width="212" height="8" rx="4" fill="#F9D3E2" />
      <rect x="246" y="326" width="148" height="8" rx="4" fill="#EC4899" />
      <circle cx="394" cy="330" r="10" fill="#fff" stroke="#EC4899" strokeWidth="4" />

      {/* value chips */}
      <rect x="486" y="128" width="134" height="48" rx="15" fill="#EC4899" opacity=".14" />
      <rect x="482" y="124" width="134" height="48" rx="15" fill="#fff" />
      <circle cx="504" cy="148" r="8" fill="#EC4899" />
      <text x="519" y="152.5" fontFamily={mono} fontWeight="700" fontSize="13" fill="#1F2937">#EC4899</text>

      <rect x="496" y="184" width="128" height="40" rx="13" fill="#fff" opacity=".78" />
      <text x="510" y="208.5" fontFamily={mono} fontSize="10.5" fill="#475569">rgb(236,72,153)</text>

      <rect x="504" y="238" width="96" height="34" rx="17" fill="#16A34A" />
      <path d="M521 255 l4 4 8 -8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="540" y="259" fontFamily={body} fontWeight="600" fontSize="11.5" fill="#fff">Copied!</text>

      {/* palette dots */}
      <circle cx="512" cy="316" r="9" fill="#F59E0B" />
      <circle cx="536" cy="316" r="9" fill="#EC4899" />
      <circle cx="560" cy="316" r="9" fill="#8B5CF6" />
      <circle cx="584" cy="316" r="9" fill="#3B82F6" />
    </svg>
  );
}

const covers = {
  queueless: Queueless,
  notionlite: NotionLite,
  phonebackend: PhoneBackend,
  weather: WeatherApp,
  northspan: Northspan,
  carouselhero: CarouselHero,
  colorpicker: ColorPicker,
};

export default function ProjectCover({ name, image }) {
  if (image) {
    /* Real screenshot (client/public/covers/…) — decorative, title is nearby */
    return (
      <img
        className="cover-svg cover-img"
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    );
  }

  const Cover = covers[name];
  if (!Cover) {
    // Graceful fallback for new projects added before their cover exists.
    return (
      <svg {...svgProps}>
        <rect width="640" height="400" fill="#E8F0FE" />
        <circle cx="320" cy="200" r="64" fill="#fff" opacity=".7" />
        <path d="M296 200 h48 M320 176 v48" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  return <Cover />;
}
