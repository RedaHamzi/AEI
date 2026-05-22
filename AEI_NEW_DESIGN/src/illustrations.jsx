// =========================================================
//   AEI Awards — SVG illustrations (ES module)
// =========================================================

export function Medallion() {
  return (
    <div className="medallion" aria-hidden="true">
      <div className="rot">
        <svg viewBox="0 0 400 400">
          <defs>
            <path id="circlePath" d="M 200,200 m -160,0 a 160,160 0 1,1 320,0 a 160,160 0 1,1 -320,0"/>
          </defs>
          <text fill="#c9a86a" fontFamily="Manrope" fontSize="11" letterSpacing="6">
            <textPath href="#circlePath">ALGERIA EXCELLENCE &amp; INNOVATION AWARDS  ·  ÉDITION I  ·  ALGER 2026  ·  </textPath>
          </text>
        </svg>
      </div>
      <div className="ring"></div>
      <div className="ring r2"></div>
      <div className="ring r3"></div>
      <div className="center">
        <span className="year">MMXXVI</span>
        <svg className="star" viewBox="0 0 100 100">
          <g fill="currentColor">
            <path d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z" opacity=".95"/>
            <circle cx="50" cy="50" r="6" fill="#0d0c09"/>
            <circle cx="50" cy="50" r="2.5" fill="#c9a86a"/>
          </g>
        </svg>
        <span className="label">PRIX · EXCELLENCE · INNOVATION</span>
      </div>
    </div>
  )
}

export function HeroLines() {
  return (
    <svg className="lines" viewBox="0 0 1200 800" preserveAspectRatio="none">
      <path d="M-20 600 Q 200 500 400 540 T 800 480 T 1220 420" />
      <path d="M-20 660 Q 200 580 400 600 T 800 540 T 1220 500" />
      <path d="M-20 720 Q 200 660 400 660 T 800 600 T 1220 580" />
      <path d="M-20 540 Q 200 420 400 480 T 800 420 T 1220 340" />
    </svg>
  )
}

export function VisionIllustration() {
  return (
    <div className="vision-illus">
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="vg" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(241,235,220,.05)"/>
          </pattern>
          <radialGradient id="vgrad" cx="50%" cy="40%" r="65%">
            <stop offset="0%"   stopColor="rgba(201,168,106,.22)"/>
            <stop offset="60%"  stopColor="rgba(201,168,106,.04)"/>
            <stop offset="100%" stopColor="rgba(201,168,106,0)"/>
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="url(#vg)"/>
        <circle cx="200" cy="200" r="170" fill="url(#vgrad)"/>
        <g fill="none" stroke="rgba(201,168,106,.22)">
          <circle cx="200" cy="200" r="80"/>
          <circle cx="200" cy="200" r="120"/>
          <circle cx="200" cy="200" r="160"/>
        </g>
        <path d="M 60 350 A 160 160 0 0 1 340 350" fill="none" stroke="rgba(201,168,106,.55)" strokeWidth="1"/>
        <g transform="translate(200 200)" fill="#c9a86a">
          <path d="M0,-80 L15,-22 L70,-40 L36,8 L80,18 L36,28 L70,80 L15,32 L0,94 L-15,32 L-70,80 L-36,28 L-80,18 L-36,8 L-70,-40 L-15,-22 Z" opacity=".9"/>
          <circle r="5" fill="#0d0c09"/>
        </g>
        <g transform="translate(40 440)">
          <line x1="0" y1="0" x2="30" y2="0" stroke="#c9a86a"/>
          <text x="0" y="22" fill="#c9a86a" fontFamily="Manrope" fontSize="10" letterSpacing="3">VISION · MMXXVI</text>
        </g>
        <g transform="translate(360 60)" textAnchor="end">
          <text fill="rgba(241,235,220,.5)" fontFamily="Manrope" fontSize="9" letterSpacing="3">N° 001 / VISION</text>
        </g>
      </svg>
    </div>
  )
}

export function NewsCover({ id = 'default' }) {
  const variants = ['a', 'b', 'c', 'd', 'e']
  const idx = Math.abs([...id].reduce((h, c) => h * 31 + c.charCodeAt(0), 7)) % variants.length
  const v = variants[idx]
  if (v === 'a') return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="500" fill="#131108"/>
      <g fill="none" stroke="rgba(201,168,106,.35)">
        {Array.from({length: 18}).map((_, i) => <line key={i} x1={i*48} y1="0" x2={i*48 - 100} y2="500"/>)}
      </g>
      <g transform="translate(560 240)" fill="#c9a86a"><path d="M0,-90 L17,-25 L78,-45 L40,9 L88,20 L40,31 L78,90 L17,36 L0,106 L-17,36 L-78,90 L-40,31 L-88,20 L-40,9 L-78,-45 L-17,-25 Z" opacity=".85"/></g>
      <text x="50" y="60" fill="rgba(241,235,220,.5)" fontFamily="Manrope" fontSize="10" letterSpacing="3">ANNONCE · 001</text>
    </svg>
  )
  if (v === 'b') return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="500" fill="#131108"/>
      <defs>
        <radialGradient id="ng2" cx="30%" cy="50%" r="70%">
          <stop offset="0%" stopColor="rgba(201,168,106,.30)"/>
          <stop offset="100%" stopColor="rgba(201,168,106,0)"/>
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill="url(#ng2)"/>
      <g fill="none" stroke="rgba(201,168,106,.4)" strokeWidth="1">
        <circle cx="240" cy="250" r="80"/>
        <circle cx="240" cy="250" r="130"/>
        <circle cx="240" cy="250" r="180"/>
      </g>
      <g transform="translate(580 250)" fill="#c9a86a">
        {[0,1,2,3,4,5,6,7].map(i => (
          <rect key={i} x="-1" y="-90" width="2" height="180" transform={`rotate(${i*22.5})`} opacity=".7"/>
        ))}
        <circle r="6"/>
      </g>
      <text x="50" y="60" fill="rgba(241,235,220,.5)" fontFamily="Manrope" fontSize="10" letterSpacing="3">JURY · 002</text>
    </svg>
  )
  if (v === 'c') return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="500" fill="#131108"/>
      <g fill="none" stroke="rgba(201,168,106,.3)">
        {Array.from({length: 14}).map((_, i) => <rect key={i} x={20+i*22} y={20+i*14} width={760-i*44} height={460-i*28}/>)}
      </g>
      <g transform="translate(400 250)" fill="#c9a86a"><path d="M0,-70 L13,-19 L60,-34 L31,7 L68,15 L31,24 L60,68 L13,28 L0,82 L-13,28 L-60,68 L-31,24 L-68,15 L-31,7 L-60,-34 L-13,-19 Z" opacity=".85"/></g>
      <text x="50" y="60" fill="rgba(241,235,220,.5)" fontFamily="Manrope" fontSize="10" letterSpacing="3">PARTENARIAT · 003</text>
    </svg>
  )
  if (v === 'd') return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="500" fill="#131108"/>
      <g fill="none" stroke="rgba(201,168,106,.32)">
        {Array.from({length: 30}).map((_, i) => <line key={i} x1="0" y1={i*18} x2="800" y2={i*18 - 80}/>)}
      </g>
      <g transform="translate(640 130)" fill="#c9a86a"><path d="M0,-50 L9,-14 L43,-25 L22,5 L48,11 L22,17 L43,50 L9,20 L0,58 L-9,20 L-43,50 L-22,17 L-48,11 L-22,5 L-43,-25 L-9,-14 Z" opacity=".8"/></g>
      <text x="50" y="60" fill="rgba(241,235,220,.5)" fontFamily="Manrope" fontSize="10" letterSpacing="3">AEI · NOTE</text>
    </svg>
  )
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="500" fill="#131108"/>
      <g fill="rgba(201,168,106,.12)">
        {Array.from({length: 8}).map((_, i) => (
          <g key={i} transform={`translate(${100 + i*90} ${250 + Math.sin(i)*60})`}>
            <path d="M0,-30 L6,-9 L25,-13 L13,4 L28,8 L13,12 L25,30 L6,12 L0,34 L-6,12 L-25,30 L-13,12 L-28,8 L-13,4 L-25,-13 L-6,-9 Z"/>
          </g>
        ))}
      </g>
      <text x="50" y="60" fill="rgba(241,235,220,.5)" fontFamily="Manrope" fontSize="10" letterSpacing="3">EDITION I</text>
    </svg>
  )
}

export function BigStar(props) {
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <path fill="currentColor" d="M50 4 L58 30 L84 22 L70 44 L96 50 L70 56 L84 78 L58 70 L50 96 L42 70 L16 78 L30 56 L4 50 L30 44 L16 22 L42 30 Z"/>
    </svg>
  )
}
