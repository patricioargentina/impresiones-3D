/**
 * Logo de El Cosito 3D: un cubo con líneas de capa (como una pieza impresa en 3D)
 * y dos ojitos que le dan personalidad de "cosito".
 * Los colores salen de la paleta de la página, así se adapta al modo oscuro.
 */
export function LogoIcono({ className }: { className?: string }) {
  const capas = [8, 11, 14];
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {/* Cara superior */}
      <path d="M20 3 35 11.5 20 20 5 11.5Z" fill="var(--logo-claro)" />
      {/* Cara izquierda */}
      <path d="M5 11.5 20 20v17L5 28.5Z" fill="var(--logo-medio)" />
      {/* Cara derecha */}
      <path d="M35 11.5 20 20v17l15-8.5Z" fill="var(--logo-oscuro)" />
      {/* Líneas de capa */}
      <g stroke="var(--logo-linea)" strokeWidth="1.1" opacity="0.5">
        {capas.map((k) => (
          <path key={k} d={`M5 ${11.5 + k} 20 ${20 + k} 35 ${11.5 + k}`} fill="none" />
        ))}
      </g>
      {/* Ojitos */}
      <ellipse cx="10.5" cy="18.4" rx="1.9" ry="2.5" fill="var(--logo-ojo)" />
      <ellipse cx="15.2" cy="21" rx="1.9" ry="2.5" fill="var(--logo-ojo)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoIcono className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-tight">El Cosito</span>
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.25em] text-acento">Impresiones 3D</span>
      </span>
    </span>
  );
}
