import Image from "next/image";
import { segmentoPorId, type Producto } from "@/data/catalogo";
import { Icono } from "./Icono";

/**
 * Imagen del producto. Si tiene foto (public/productos/), la muestra;
 * si no, un fondo con líneas de capa (como una pieza impresa) y un ícono.
 */
export function ProductoArte({ producto, grande = false }: { producto: Producto; grande?: boolean }) {
  if (producto.foto) {
    return (
      <div className="relative aspect-[4/3] w-full max-w-full overflow-hidden bg-[#efeae3]">
        <Image
          src={producto.foto}
          alt={producto.nombre}
          fill
          sizes={grande ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover"
          priority={grande}
        />
      </div>
    );
  }
  const color = segmentoPorId(producto.segmento)?.color ?? "#888";
  return (
    <div
      className="capas relative grid aspect-[4/3] w-full max-w-full place-items-center overflow-hidden"
      style={{ ["--seg" as string]: color }}
    >
      <Icono nombre={producto.icono} className={grande ? "h-28 w-28" : "h-16 w-16"} strokeWidth={grande ? 1.2 : 1.5} />
    </div>
  );
}
