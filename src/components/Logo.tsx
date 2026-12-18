/**
 * Logo de El Cosito 3D: una boquilla de impresora 3D que larga un hilo de filamento,
 * y ese mismo hilo escribe el nombre en letra cursiva, como si la impresora lo dibujara.
 * Los colores salen de la paleta de la página, así se adaptan solos al modo oscuro.
 */

/** Boquilla sola con el hilo saliendo (para espacios chicos, como el pie de página) */
export function BoquillaIcono({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M11 2h10M11 5h10" stroke="var(--texto)" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="7" y="7.5" width="18" height="8" rx="2" fill="var(--texto)" />
      <path d="M12 15.5h8l-3 5h-2Z" fill="var(--texto)" />
      <path d="M16 20.5c0 6 3 8.5 9 8.5" fill="none" stroke="var(--filamento)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** Logo completo: boquilla + hilo que escribe "El Cosito 3D" */
export function Logo() {
  return (
    <span className="relative flex items-start" style={{ height: 52 }}>
      <svg viewBox="0 0 46 52" width="46" height="52" className="shrink-0 overflow-visible" aria-hidden="true">
        <path d="M10 3h11M10 6.5h11" stroke="var(--texto)" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="5" y="9.5" width="21" height="10" rx="2.5" fill="var(--texto)" />
        <path d="M10.5 19.5h10l-3.6 6.5h-2.8Z" fill="var(--texto)" />
        {/* El hilo sale de la punta, baja y entra en la "E" sin cortarse */}
        <path d="M15.5 26C15.5 37.5 20.5 42.5 29 42.5C35 42.5 38 40 41.5 38.3" fill="none" stroke="var(--filamento)" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
      <span
        className="-ml-4 whitespace-nowrap font-script text-[30px] leading-none text-filamento"
        style={{ paddingTop: 12 }}
      >
        El Cosito 3D
      </span>
    </span>
  );
}
