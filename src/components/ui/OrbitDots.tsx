const count = 16;

export function OrbitDots({ radius = 14, size = 1.05 }: { radius?: number; size?: number }) {
  return Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${i * 360 / count})`}>
      <circle cy={-radius} r={i % 4 === 0 ? size * 1.43 : size} />
    </g>
  ));
}
