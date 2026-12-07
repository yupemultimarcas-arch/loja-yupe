/** Riscos diagonais azuis inspirados nas artes da marca. */
export function Riscos({ className = '', cor = '#073BFF' }: { className?: string; cor?: string }) {
  const barras = [
    { x: 0, largura: 10, opacidade: 1 },
    { x: 22, largura: 5, opacidade: 0.55 },
    { x: 38, largura: 16, opacidade: 1 },
    { x: 66, largura: 6, opacidade: 0.4 },
    { x: 84, largura: 10, opacidade: 0.85 },
  ]

  return (
    <svg viewBox="0 0 130 100" preserveAspectRatio="none" aria-hidden="true" className={className}>
      {barras.map((b) => (
        <polygon
          key={b.x}
          points={`${b.x + 30},0 ${b.x + 30 + b.largura},0 ${b.x + b.largura},100 ${b.x},100`}
          fill={cor}
          opacity={b.opacidade}
        />
      ))}
    </svg>
  )
}

/** Traços diagonais pretos e finos que acompanham os riscos azuis. */
export function RiscosPretos({ className = '' }: { className?: string }) {
  const tracos = [
    { x: 0, largura: 2.5 },
    { x: 12, largura: 1.2 },
    { x: 22, largura: 1.2 },
  ]

  return (
    <svg viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true" className={className}>
      {tracos.map((t) => (
        <polygon
          key={t.x}
          points={`${t.x + 28},0 ${t.x + 28 + t.largura},0 ${t.x + t.largura},100 ${t.x},100`}
          fill="#050505"
        />
      ))}
    </svg>
  )
}
