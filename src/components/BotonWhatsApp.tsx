import { NEGOCIO, linkWhatsApp } from "@/config";
import { IconoWhatsApp } from "./IconosRedes";

/** Botón flotante de WhatsApp, siempre visible abajo a la derecha */
export function BotonWhatsApp() {
  return (
    <a
      href={linkWhatsApp(`Hola ${NEGOCIO.nombre}! Vi el catálogo y quería hacer una consulta.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed z-30 flex items-center gap-2 rounded-full bg-[#1f8f4e] px-4 py-3 font-semibold text-white shadow-lg transition hover:bg-[#187a42] motion-reduce:transition-none"
      style={{
        right: "calc(16px + env(safe-area-inset-right, 0px))",
        bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <IconoWhatsApp className="h-6 w-6" />
      <span className="hidden sm:inline">Escribinos</span>
    </a>
  );
}
