const toRgb = (hex) => {
  const value = hex.replace('#', '')
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16))
}

const mix = (hex, target, ratio) => {
  const from = toRgb(hex)
  const to = toRgb(target)
  const channels = from.map((channel, index) => Math.round(channel + (to[index] - channel) * ratio))
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
}

const silhouettes = {
  dress: [
    'M252 186 Q300 166 348 186 L362 330 Q300 352 238 330 Z',
    'M238 326 Q300 350 362 326 L430 646 Q300 686 170 646 Z',
  ],
  coat: [
    'M236 178 L364 178 L400 300 L382 650 Q300 674 218 650 L200 300 Z',
    'M236 180 L196 316 L168 536 L206 548 L246 330 Z',
    'M364 180 L404 316 L432 536 L394 548 L354 330 Z',
  ],
  blouse: [
    'M244 190 Q300 172 356 190 L368 250 L410 284 L372 332 L354 300 L356 560 Q300 580 244 560 L246 300 L228 332 L190 284 L232 250 Z',
  ],
  skirt: ['M232 276 Q300 292 368 276 L448 650 Q300 688 152 650 Z'],
  trousers: ['M226 250 Q300 236 374 250 L388 330 L356 670 L300 674 L294 396 L288 674 L232 670 L212 330 Z'],
  bag: ['M206 300 H394 A26 26 0 0 1 420 326 V558 A26 26 0 0 1 394 584 H206 A26 26 0 0 1 180 558 V326 A26 26 0 0 1 206 300 Z'],
  scarf: [
    'M300 210 L438 348 L300 486 L162 348 Z',
    'M300 486 L270 566 L300 592 L330 566 Z',
  ],
}

function Silhouette({ shape, fill, stroke, strokeWidth = 0 }) {
  return (
    <g>
      {(silhouettes[shape] || []).map((path) => (
        <path key={path} d={path} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      ))}
    </g>
  )
}

function GarmentDetails({ shape, color, deep }) {
  if (shape === 'dress') {
    return (
      <g>
        <path d="M240 328 Q300 348 360 328" fill="none" stroke={deep} strokeWidth="6" strokeLinecap="round" />
        <path d="M262 200 Q300 216 338 200" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.5" />
        <path d="M270 340 Q254 470 228 638" fill="none" stroke={deep} strokeWidth="2" opacity="0.22" />
        <path d="M330 340 Q346 470 372 638" fill="none" stroke={deep} strokeWidth="2" opacity="0.22" />
        <path d="M286 342 Q276 480 264 648" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.16" />
        <path d="M212 640 Q300 668 388 640" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
      </g>
    )
  }
  if (shape === 'coat') {
    return (
      <g>
        <path d="M252 182 L300 268 L264 336 L300 300 L348 182" fill="none" stroke={deep} strokeWidth="2" opacity="0.75" />
        <path d="M300 268 L300 654" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.5" />
        <path d="M246 334 Q236 470 242 640" fill="none" stroke={deep} strokeWidth="2" opacity="0.2" />
        <path d="M354 334 Q364 470 358 640" fill="none" stroke={deep} strokeWidth="2" opacity="0.2" />
        <path d="M252 190 Q300 206 348 190" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.18" />
        <circle cx="300" cy="380" r="4" fill={deep} />
        <circle cx="300" cy="466" r="4" fill={deep} />
        <circle cx="300" cy="552" r="4" fill={deep} />
        <path d="M222 640 Q300 662 378 640" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
      </g>
    )
  }
  if (shape === 'blouse') {
    return (
      <g>
        <path d="M244 190 L300 236 L274 254 L300 272 L356 190" fill="none" stroke={deep} strokeWidth="2" opacity="0.7" />
        <path d="M300 272 L300 556" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.45" />
        <path d="M262 286 Q252 420 254 548" fill="none" stroke={deep} strokeWidth="2" opacity="0.2" />
        <path d="M338 286 Q348 420 346 548" fill="none" stroke={deep} strokeWidth="2" opacity="0.2" />
        <path d="M232 252 Q214 272 202 286" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.16" />
        <circle cx="300" cy="340" r="3.5" fill={deep} />
        <circle cx="300" cy="404" r="3.5" fill={deep} />
        <circle cx="300" cy="468" r="3.5" fill={deep} />
        <path d="M252 552 Q300 570 348 552" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
      </g>
    )
  }
  if (shape === 'skirt') {
    return (
      <g>
        <path d="M266 288 L236 660" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.35" />
        <path d="M300 292 L300 672" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.35" />
        <path d="M334 288 L364 660" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.35" />
        <path d="M282 290 L268 666" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.16" />
        <path d="M318 290 L332 666" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.16" />
        <path d="M234 282 Q300 300 366 282" fill="none" stroke={deep} strokeWidth="8" strokeLinecap="round" />
        <path d="M180 644 Q300 678 420 644" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
      </g>
    )
  }
  if (shape === 'trousers') {
    return (
      <g>
        <path d="M226 282 Q300 296 374 282" fill="none" stroke={deep} strokeWidth="8" strokeLinecap="round" />
        <path d="M300 296 L300 386" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.5" />
        <path d="M248 300 Q244 470 252 650" fill="none" stroke={deep} strokeWidth="2" opacity="0.22" />
        <path d="M352 300 Q356 470 348 650" fill="none" stroke={deep} strokeWidth="2" opacity="0.22" />
        <path d="M268 310 Q264 480 270 652" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.14" />
        <path d="M334 310 Q338 480 330 652" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity="0.14" />
        <path d="M232 656 L286 660" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
        <path d="M302 660 L356 656" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
      </g>
    )
  }
  if (shape === 'bag') {
    return (
      <g>
        <path d="M234 300 Q300 270 366 300" fill="none" stroke={deep} strokeWidth="12" strokeLinecap="round" />
        <path d="M180 366 Q300 394 420 366" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.5" />
        <path d="M196 330 Q300 356 404 330" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.18" />
        <rect x="270" y="398" width="60" height="36" rx="8" fill={deep} opacity="0.8" />
        <path d="M196 570 Q300 592 404 570" fill="none" stroke={deep} strokeWidth="2" opacity="0.35" />
      </g>
    )
  }
  if (shape === 'scarf') {
    return (
      <g>
        <path d="M300 246 L402 348 L300 450 L198 348 Z" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.5" />
        <path d="M300 210 L300 486" fill="none" stroke={deep} strokeWidth="2" opacity="0.2" />
        <path d="M234 348 Q300 300 366 348 Q300 396 234 348 Z" fill={deep} opacity="0.25" />
        <path d="M300 486 L300 586" fill="none" stroke={deep} strokeWidth="1.5" opacity="0.4" />
      </g>
    )
  }
  return (
    <g>
      <path d="M180 250 Q300 150 420 250" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
      <circle cx="300" cy="342" r="34" fill="none" stroke={color} strokeWidth="8" />
      <path d="M300 376 L300 520" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <path d="M286 520 L314 520" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <circle cx="300" cy="342" r="10" fill={deep} opacity="0.55" />
    </g>
  )
}

export default function ProductVisual({ product, view = 'front', className = '' }) {
  const base = product.color
  const soft = mix(base, '#FFFFFF', 0.78)
  const pale = mix(base, '#FBF5F3', 0.88)
  const deep = mix(base, '#2B2225', 0.42)
  const gradientId = `bg-${product.id}-${view}`
  const fabricId = `fabric-${product.id}-${view}`
  const weaveId = `weave-${product.id}-${view}`
  const clipId = `clip-${product.id}-${view}`
  const shadowId = `sh-${product.id}-${view}`
  const transform = view === 'detail'
    ? 'translate(-280 -250) scale(1.85)'
    : view === 'worn'
      ? 'translate(6 8) scale(1.04)'
      : 'translate(0 0) scale(1)'

  return (
    <svg className={className} viewBox="0 0 600 750" role="img" aria-label={`${product.name} — ${product.colorName}`}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pale} />
          <stop offset="55%" stopColor={soft} />
          <stop offset="100%" stopColor={mix(base, '#FBF5F3', 0.62)} />
        </linearGradient>
        <linearGradient id={fabricId} x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor={mix(base, '#FFFFFF', 0.3)} />
          <stop offset="42%" stopColor={base} />
          <stop offset="72%" stopColor={mix(base, '#2B2225', 0.09)} />
          <stop offset="100%" stopColor={mix(base, '#2B2225', 0.2)} />
        </linearGradient>
        <pattern id={weaveId} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0 V12" stroke={deep} strokeWidth="1" opacity="0.16" />
          <path d="M6 0 V12" stroke="#FFFFFF" strokeWidth="1" opacity="0.12" />
        </pattern>
        <clipPath id={clipId}>
          <Silhouette shape={product.shape} fill="#FFFFFF" />
        </clipPath>
        <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2B2225" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2B2225" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="750" fill={`url(#${gradientId})`} />
      <circle cx="470" cy="130" r="190" fill="#FFFFFF" opacity="0.16" />
      <path d="M0 612 Q150 566 300 612 T600 612 L600 750 L0 750 Z" fill="#FFFFFF" opacity="0.12" />
      {view === 'worn' && (
        <g opacity="0.16" fill={deep}>
          <circle cx="300" cy="146" r="42" />
          <path d="M214 236 Q300 196 386 236 L386 300 L214 300 Z" />
        </g>
      )}
      <ellipse cx="300" cy="688" rx="150" ry="26" fill={`url(#${shadowId})`} />
      <g transform={transform}>
        <Silhouette shape={product.shape} fill={`url(#${fabricId})`} stroke={deep} strokeWidth="2" />
        <g clipPath={`url(#${clipId})`}>
          <rect x="140" y="140" width="320" height="560" fill={`url(#${weaveId})`} opacity="0.55" />
          <path d="M140 200 L260 200 L460 700 L340 700 Z" fill="#FFFFFF" opacity="0.06" />
        </g>
        <GarmentDetails shape={product.shape} color={base} deep={deep} />
      </g>
      {view === 'detail' && (
        <g stroke="#FFFFFF" strokeWidth="2" opacity="0.22" fill="none">
          <path d="M-40 200 Q180 120 400 220 T760 180" />
          <path d="M-40 300 Q180 220 400 320 T760 280" />
          <path d="M-40 400 Q180 320 400 420 T760 380" />
          <path d="M-40 500 Q180 420 400 520 T760 480" />
          <path d="M-40 600 Q180 520 400 620 T760 580" />
        </g>
      )}
      <text x="40" y="712" fill={deep} fontSize="15" letterSpacing="6" fontFamily="Georgia, serif" opacity="0.55">
        LAÏLA · 2026
      </text>
    </svg>
  )
}
