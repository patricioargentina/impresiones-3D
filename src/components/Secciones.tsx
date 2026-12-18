import { NEGOCIO, linkWhatsApp, redesActivas } from "@/config";
import { MEDIOS_PAGO, PASOS_A_MEDIDA, PREGUNTAS, TRABAJOS } from "@/data/sitio";
import { ICONO_RED, IconoWhatsApp } from "./IconosRedes";
import { CopiarTexto } from "./CopiarTexto";

function Titulo({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <p className="etiqueta text-acento">{etiqueta}</p>
      <h2 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">{children}</h2>
    </div>
  );
}

/** Pedí tu pieza a medida: tres pasos y botón de WhatsApp */
export function PedidoAMedida() {
  return (
    <section id="a-medida" className="scroll-mt-6 border-t border-linea py-14">
      <Titulo etiqueta="A medida">¿No encontrás lo que buscás? Lo diseñamos para vos</Titulo>
      <ol className="grid gap-4 md:grid-cols-3">
        {PASOS_A_MEDIDA.map((p, i) => (
          <li key={p.titulo} className="flex gap-4 rounded-xl border border-linea bg-superficie p-5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-acento-suave font-display font-bold text-acento">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold">{p.titulo}</h3>
              <p className="mt-1 text-sm text-tenue">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      <a
        href={linkWhatsApp(`Hola ${NEGOCIO.nombre}! Quiero pedir una pieza a medida. Les cuento la idea: `)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-acento px-5 py-3 font-semibold text-fondo hover:opacity-90"
      >
        <IconoWhatsApp className="h-5 w-5" />
        Pedir presupuesto por WhatsApp
      </a>
    </section>
  );
}

/** Preguntas frecuentes, desplegables */
export function PreguntasFrecuentes() {
  return (
    <section id="preguntas" className="scroll-mt-6 border-t border-linea py-14">
      <Titulo etiqueta="Preguntas frecuentes">Lo que más nos consultan</Titulo>
      <div className="divide-y divide-linea rounded-xl border border-linea bg-superficie">
        {PREGUNTAS.map((q) => (
          <details key={q.pregunta} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
              {q.pregunta}
              <span aria-hidden="true" className="text-xl leading-none text-acento transition group-open:rotate-45 motion-reduce:transition-none">
                +
              </span>
            </summary>
            <p className="mt-2 max-w-prose text-tenue">{q.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Galería de trabajos realizados */
export function Galeria() {
  const ig = redesActivas().find((r) => r.id === "instagram");
  return (
    <section id="trabajos" className="scroll-mt-6 border-t border-linea py-14">
      <Titulo etiqueta="Trabajos realizados">Algunas piezas que ya imprimimos</Titulo>
      {TRABAJOS.length ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {TRABAJOS.map((t) => (
            <figure key={t.foto} className="overflow-hidden rounded-xl border border-linea bg-superficie">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.foto} alt={t.titulo} className="aspect-square w-full max-w-full object-cover" />
              <figcaption className="p-3 text-sm">{t.titulo}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-linea px-6 py-10 text-center text-tenue">
          <p>Muy pronto vas a ver acá fotos de trabajos que hicimos para nuestros clientes.</p>
          {ig && (
            <p className="mt-2">
              Mientras tanto, miralos en{" "}
              <a href={ig.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-acento underline-offset-4 hover:underline">
                nuestro Instagram
              </a>
              .
            </p>
          )}
        </div>
      )}
    </section>
  );
}

/** Contacto: WhatsApp y redes, bien visibles */
export function Contacto() {
  const redes = redesActivas();
  const tarjeta = "flex items-center gap-4 rounded-xl border border-linea bg-superficie p-5 transition hover:border-acento motion-reduce:transition-none";
  return (
    <section id="contacto" className="scroll-mt-6 border-t border-linea py-14">
      <Titulo etiqueta="Contacto">Escribinos, respondemos por WhatsApp</Titulo>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={linkWhatsApp(`Hola ${NEGOCIO.nombre}! Quería hacer una consulta.`)} target="_blank" rel="noopener noreferrer" className={tarjeta}>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1f8f4e] text-white">
            <IconoWhatsApp className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block font-semibold">WhatsApp</span>
            <span className="block tabular-nums text-tenue">{NEGOCIO.telefonoVisible}</span>
          </span>
        </a>
        {redes.map((r) => {
          const I = ICONO_RED[r.id];
          return (
            <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className={tarjeta}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-acento text-fondo">
                <I className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{r.nombre}</span>
                <span className="block truncate text-tenue">{r.usuario}</span>
              </span>
            </a>
          );
        })}
      </div>

      <div className="mt-10">
        <h3 className="etiqueta text-tenue">Medios de pago</h3>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {MEDIOS_PAGO.map((m) => (
            <li key={m.nombre} className="rounded-xl border border-linea bg-superficie px-4 py-3">
              <span className="block font-semibold">{m.nombre}</span>
              <span className="block text-sm text-tenue">{m.detalle}</span>
            </li>
          ))}
        </ul>
        {NEGOCIO.transferencia.alias && (
          <div className="mt-3 flex flex-col gap-3 rounded-xl border border-linea bg-superficie px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <span className="block text-sm text-tenue">Para transferir ({NEGOCIO.transferencia.entidad})</span>
              <span className="block break-all font-mono text-lg font-semibold tracking-wide">
                {NEGOCIO.transferencia.alias}
              </span>
              {NEGOCIO.transferencia.titular && (
                <span className="mt-1 block text-sm text-tenue">Titular: {NEGOCIO.transferencia.titular}</span>
              )}
            </div>
            <CopiarTexto texto={NEGOCIO.transferencia.alias} etiqueta="Copiar alias" />
          </div>
        )}
      </div>
    </section>
  );
}
