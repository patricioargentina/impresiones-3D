"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Botón que copia un texto (por ejemplo, el alias para transferir) */
export function CopiarTexto({ texto, etiqueta }: { texto: string; etiqueta: string }) {
  const [copiado, setCopiado] = useState(false);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* si el navegador no deja copiar, el alias igual queda a la vista */
    }
  }
  return (
    <button
      type="button"
      onClick={copiar}
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-linea px-4 py-2.5 text-sm font-semibold hover:border-texto"
      aria-live="polite"
    >
      {copiado ? <Check className="h-4 w-4 text-ok" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      {copiado ? "¡Copiado!" : etiqueta}
    </button>
  );
}
