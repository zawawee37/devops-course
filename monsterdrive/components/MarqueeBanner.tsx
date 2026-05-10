export default function MarqueeBanner() {
  const items = [
    'PRECISION ENGINEERING',
    'HIGH EFFICIENCY ≥ 99%',
    'INDUSTRIAL GRADE',
    'BLDC + PMSM SUPPORT',
    'CAN BUS READY',
    'ETHERCAT COMPATIBLE',
    'CUSTOM PCB DESIGN',
    'OWASP COMPLIANT',
    'MADE IN THAILAND',
  ]

  const repeated = [...items, ...items]

  return (
    <div className="py-6 border-y border-border-glow overflow-hidden bg-bg-secondary/40">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 mx-8">
            <span className="font-orbitron text-xs tracking-widest text-gray-500 uppercase">
              {item}
            </span>
            <span className="text-accent-cyan/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
