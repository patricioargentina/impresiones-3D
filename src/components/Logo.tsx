/**
 * Logos de El Cosito 3D. Los colores salen de la paleta de la página,
 * así se adaptan solos al modo oscuro.
 *
 * - LogoBoquilla (el que se usa): una boquilla de impresora 3D que larga un hilo
 *   de filamento; el hilo dobla y sigue por debajo del nombre, como si lo dibujara.
 * - LogoCubo (alternativa guardada): cubo con líneas de capa y dos ojitos.
 */

/** Boquilla sola con el hilo saliendo (para espacios chicos, como el pie de página) */
export function BoquillaIcono({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {/* Disipador */}
      <path d="M11 2h10M11 5h10" stroke="var(--texto)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Bloque calentador */}
      <rect x="7" y="7.5" width="18" height="8" rx="2" fill="var(--texto)" />
      {/* Punta */}
      <path d="M12 15.5h8l-3 5h-2Z" fill="var(--texto)" />
      {/* Filamento */}
      <path d="M16 20.5c0 6 3 8.5 9 8.5" fill="none" stroke="var(--acento)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** Logo completo: boquilla + hilo que subraya el nombre */
export function Logo() {
  return (
    <span className="flex items-start" style={{ height: 48 }}>
      <svg viewBox="0 0 34 48" width="34" height="48" className="shrink-0" aria-hidden="true">
        <path d="M11 3h12M11 6.5h12" stroke="var(--texto)" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="6" y="9.5" width="22" height="10" rx="2.5" fill="var(--texto)" />
        <path d="M11.5 19.5h11l-4 6.5h-3Z" fill="var(--texto)" />
        {/* El hilo sale de la punta, baja y dobla hacia la derecha */}
        <path d="M17 26c0 12 5 18.5 17 18.5" fill="none" stroke="var(--acento)" strokeWidth="3" />
      </svg>
      <span
        className="flex items-end gap-1.5 border-b-[3px] border-acento pb-1 pl-1 pr-1 leading-none"
        style={{ height: 46 }}
      >
        <span className="font-display text-[22px] font-bold tracking-tight">El Cosito</span>
        <span className="font-display text-[22px] font-bold tracking-tight text-acento">3D</span>
      </span>
    </span>
  );
}

/** Alternativa: cubo con líneas de capa y ojitos */
export function LogoCubo({ className }: { className?: string }) {
  const capas = [8, 11, 14];
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 3 35 11.5 20 20 5 11.5Z" fill="var(--logo-claro)" />
      <path d="M5 11.5 20 20v17L5 28.5Z" fill="var(--logo-medio)" />
      <path d="M35 11.5 20 20v17l15-8.5Z" fill="var(--logo-oscuro)" />
      <g stroke="var(--logo-linea)" strokeWidth="1.1" opacity="0.5">
        {capas.map((k) => (
          <path key={k} d={`M5 ${11.5 + k} 20 ${20 + k} 35 ${11.5 + k}`} fill="none" />
        ))}
      </g>
      <ellipse cx="10.5" cy="18.4" rx="1.9" ry="2.5" fill="var(--logo-ojo)" />
      <ellipse cx="15.2" cy="21" rx="1.9" ry="2.5" fill="var(--logo-ojo)" />
    </svg>
  );
}
