import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/inter";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/pacifico/400.css";
import { SEGMENTOS } from "@/data/catalogo";
import { NEGOCIO, linkWhatsApp, redesActivas } from "@/config";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Logo, BoquillaIcono } from "@/components/Logo";
import { ICONO_RED, IconoWhatsApp } from "@/components/IconosRedes";
import "./globals.css";

export const viewport: Viewport = { colorScheme: "only light", themeColor: "#f7f5f2" };

export const metadata: Metadata = {
  metadataBase: new URL("https://elcosito3d-sapt.vercel.app"),
  title: { default: NEGOCIO.nombre, template: `%s · ${NEGOCIO.nombre}` },
  description: "Impresión 3D a pedido y a medida: objetos para la casa, el jardín, el trabajo o para regalar. Hecho en Argentina.",
  openGraph: { siteName: NEGOCIO.nombre, locale: "es_AR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const redes = redesActivas();
  return (
    <html lang="es-AR">
      <body className="min-h-dvh antialiased">
        <header className="border-b border-linea">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
            <Link href="/" className="flex items-center gap-2" aria-label={`${NEGOCIO.nombre}, ir al inicio`}>
              <Logo />
            </Link>
            <nav aria-label="Secciones" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {SEGMENTOS.map((s) => (
                <Link key={s.id} href={`/segmento/${s.id}`} className="text-tenue hover:text-texto">
                  {s.nombre}
                </Link>
              ))}
              <Link href="/#a-medida" className="font-semibold text-acento hover:underline">A medida</Link>
              <Link href="/#contacto" className="font-semibold text-acento hover:underline">Contacto</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="border-t border-linea">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-28 pt-10 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 font-display text-lg font-bold">
                <BoquillaIcono className="h-7 w-7" />
                {NEGOCIO.nombre}
              </p>
              <p className="mt-1 max-w-prose text-sm text-tenue">
                Impresión 3D a pedido y a medida. Consultanos por colores, medidas o diseños propios.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <p className="etiqueta text-tenue">Seguinos</p>
              <a
                href={linkWhatsApp(`Hola ${NEGOCIO.nombre}! Quería hacer una consulta.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-acento"
              >
                <IconoWhatsApp className="h-5 w-5" />
                <span className="tabular-nums">{NEGOCIO.telefonoVisible}</span>
              </a>
              {redes.map((r) => {
                const I = ICONO_RED[r.id];
                return (
                  <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-acento">
                    <I className="h-5 w-5" />
                    <span>{r.usuario}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </footer>

        <BotonWhatsApp />
      </body>
    </html>
  );
}
