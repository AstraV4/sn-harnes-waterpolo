/*
 * Visuels aquatiques dessinés (SVG) qui tiennent la place des photos du club.
 * Chaque scène se remplace par une photo via le champ `photo` dans data.js.
 */

const Ball = ({ cx, cy, r, sw = 3 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#F5D90A" />
    <circle cx={cx} cy={cy} r={r} fill="url(#ball-shade)" />
    <path
      d={`M${cx - r * 0.95} ${cy - r * 0.28}c${r * 0.6} ${r * 0.32} ${r * 1.3} ${r * 0.32} ${r * 1.9} 0M${cx - r * 0.55} ${cy - r * 0.83}c${r * 0.2} ${r * 0.6} ${r * 0.18} ${r * 1.15} ${-r * 0.08} ${r * 1.78}M${cx + r * 0.55} ${cy - r * 0.83}c${-r * 0.2} ${r * 0.6} ${-r * 0.18} ${r * 1.15} ${r * 0.08} ${r * 1.78}`}
      fill="none"
      stroke="#1257A6"
      strokeWidth={sw}
      strokeLinecap="round"
    />
  </g>
)

const Defs = () => (
  <defs>
    <radialGradient id="ball-shade" cx="35%" cy="30%" r="75%">
      <stop offset="0" stopColor="#fff" stopOpacity=".55" />
      <stop offset=".5" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".35" />
    </radialGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0B6FA8" />
      <stop offset="1" stopColor="#020B18" />
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#E8B48F" />
      <stop offset="1" stopColor="#B97B57" />
    </linearGradient>
    <pattern id="net" width="14" height="14" patternUnits="userSpaceOnUse">
      <path d="M0 0L14 14M14 0L0 14" stroke="#fff" strokeOpacity=".35" strokeWidth="1" />
    </pattern>
  </defs>
)

const Surface = ({ y = 120, w = 400 }) => (
  <g>
    <rect x="0" y={y} width={w} height={400} fill="url(#water)" />
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M0 ${y + i * 14} q ${w / 8} -8 ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0`}
        stroke="#00E5FF"
        strokeOpacity={0.5 - i * 0.14}
        strokeWidth="2"
        fill="none"
      />
    ))}
  </g>
)

const SCENES = {
  shot: (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="400" height="400" fill="#03213A" />
      <Surface y={250} />
      {/* bras levé et ballon */}
      <path d="M215 255 C 225 200 238 150 250 105" stroke="url(#skin)" strokeWidth="22" strokeLinecap="round" fill="none" />
      <circle cx="200" cy="262" r="30" fill="#0B2A4A" />
      <path d="M172 258a28 28 0 0 1 56 0" fill="#00A8E8" />
      <text x="200" y="256" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight="800" fontSize="20" fill="#fff">7</text>
      <Ball cx={258} cy={82} r={30} />
      {[...Array(9)].map((_, i) => (
        <circle key={i} cx={150 + i * 12} cy={262 + ((i * 7) % 15)} r={2 + (i % 3)} fill="#E6FBFF" opacity=".8" />
      ))}
    </svg>
  ),
  goal: (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="400" height="400" fill="#041C33" />
      <rect x="60" y="110" width="280" height="150" fill="url(#net)" />
      <path d="M60 260V110h280v150" stroke="#fff" strokeWidth="10" fill="none" />
      <Surface y={240} />
      <Ball cx={250} cy={200} r={26} />
    </svg>
  ),
  caps: (
    <svg viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="300" height="500" fill="#031629" />
      {[1, 4, 7, 10, 13].map((n, i) => (
        <g key={n} transform={`translate(150 ${70 + i * 90})`}>
          <path d="M-62 18a62 52 0 0 1 124 0v10h-124z" fill={i % 2 ? '#F4F7FA' : '#00A8E8'} />
          <circle cx="-62" cy="22" r="13" fill="none" stroke={i % 2 ? '#9FB3C8' : '#0577A6'} strokeWidth="4" />
          <circle cx="62" cy="22" r="13" fill="none" stroke={i % 2 ? '#9FB3C8' : '#0577A6'} strokeWidth="4" />
          <text y="14" textAnchor="middle" fontFamily="Barlow Condensed" fontWeight="800" fontSize="34" fill={i % 2 ? '#020B18' : '#fff'}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  ),
  ball: (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="400" height="400" fill="#05253F" />
      <Surface y={215} />
      <ellipse cx="200" cy="232" rx="110" ry="14" fill="#00E5FF" opacity=".25" />
      <Ball cx={200} cy={195} r={64} sw={5} />
    </svg>
  ),
  lanes: (
    <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="800" height="400" fill="#0A5E91" />
      {[...Array(9)].map((_, i) => (
        <rect key={i} x={0} y={i * 50 - 3} width="800" height="6" fill="#02223D" opacity=".55" />
      ))}
      {[...Array(9)].map((_, i) => (
        <g key={`l${i}`}>
          {[...Array(40)].map((__, k) => (
            <rect key={k} x={k * 20} y={i * 50 + 22} width="12" height="6" rx="3" fill={k % 5 === 0 ? '#F5D90A' : '#E6F7FF'} />
          ))}
        </g>
      ))}
      <path d="M0 0H800V400H0Z" fill="url(#water)" opacity=".35" />
    </svg>
  ),
  huddle: (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="400" height="400" fill="#04182C" />
      <Surface y={230} />
      {[-120, -60, 0, 60, 120].map((dx, i) => (
        <g key={dx} transform={`translate(${200 + dx} ${238 - Math.abs(dx) * 0.12})`}>
          <path d={`M0 -6 L ${-dx * 0.92} ${-70 + Math.abs(dx) * 0.12}`} stroke="url(#skin)" strokeWidth="14" strokeLinecap="round" />
          <circle r="24" fill={i % 2 ? '#F4F7FA' : '#00A8E8'} />
          <path d="M-24 2a24 24 0 0 1 48 0" fill={i % 2 ? '#DDE6EE' : '#0688BF'} />
        </g>
      ))}
    </svg>
  ),
}

export default function Scene({ name, className = '' }) {
  return (
    <div className={`relative h-full w-full overflow-hidden [&>svg]:h-full [&>svg]:w-full ${className}`}>
      {SCENES[name]}
      {name !== 'caps' && <div className="scene-caustics" />}
      <div className="scene-sheen" />
    </div>
  )
}
