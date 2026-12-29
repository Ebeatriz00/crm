const bubbles = [
  { x: 60, y: 235, size: 17, fill: '#f7b3a5' },
  { x: 130, y: 180, size: 26, fill: '#f7b3a5' },
  { x: 205, y: 240, size: 13, fill: '#ffffff' },
  { x: 240, y: 135, size: 36, fill: '#0d2f3f' },
  { x: 325, y: 195, size: 21, fill: '#f7b3a5' },
  { x: 375, y: 95, size: 30, fill: '#ffffff' },
  { x: 455, y: 150, size: 18, fill: '#0d2f3f' },
  { x: 520, y: 62, size: 48, fill: '#0d2f3f' },
]

export function Showcase() {
  return (
    <svg viewBox="0 0 600 290" aria-hidden="true" className="w-full max-w-2xl">
      <path
        d="M20 265C160 250 210 170 330 150S470 70 580 20"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      {bubbles.map(({ x, y, size, fill }, index) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={size}
          fill={fill}
          className="origin-center animate-pop [transform-box:fill-box]"
          style={{ animationDelay: `${index * 90}ms` }}
        />
      ))}
    </svg>
  )
}
