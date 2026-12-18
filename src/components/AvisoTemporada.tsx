import Link from "next/link";
import { Gift } from "lucide-react";
import { AVISO_TEMPORADA as A } from "@/data/sitio";
import { linkWhatsApp } from "@/config";

export function AvisoTemporada() {
  if (!A.activo) return null;
  return (
    <section
      aria-label={A.titulo}
      className="mb-10 flex flex-col gap-4 rounded-2xl bg-acento-suave p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6"
    >
      <Gift className="h-10 w-10 shrink-0 text-acento" strokeWidth={1.5} aria-hidden />
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-xl font-semibold text-texto">{A.titulo}</h2>
        <p className="mt-1 text-sm text-tenue sm:text-base">{A.texto}</p>
      </div>
      <div className="flex flex-col gap-2 sm:shrink-0 sm:items-end">
        <Link
          href={A.enlace}
          className="rounded-lg bg-acento px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
        >
          {A.boton}
        </Link>
        <a
          href={linkWhatsApp(A.mensajeWhatsApp)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-sm font-medium text-acento underline-offset-4 hover:underline"
        >
          Consultar por WhatsApp
        </a>
      </div>
    </section>
  );
}
