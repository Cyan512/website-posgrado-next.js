import DisenoPublico from "@/src/app/(publico)/layout";
import { servicioTiposPrograma } from "@/src/servicios/servicios";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import Image from "next/image";

export default async function PaginaDetalleTipoPrograma({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let tipo: Awaited<ReturnType<typeof servicioTiposPrograma.obtenerPorSlug>>;
  let programas: Awaited<ReturnType<typeof servicioTiposPrograma.listarProgramas>>;
  try { tipo = await servicioTiposPrograma.obtenerPorSlug(slug); programas = await servicioTiposPrograma.listarProgramas(slug); } catch {
    try { tipo = await servicioTiposPrograma.obtenerPorSlug(slug); programas = { contenido: [], pagina: 0, tamanio: 0, totalElementos: 0, totalPaginas: 0, ultima: true, primera: true } as any; } catch { notFound(); }
  }
  return (
    <DisenoPublico>
      {tipo.heroImageUrl && (
        <div className="relative h-64 w-full"><Image src={tipo.heroImageUrl} alt={tipo.nombre} fill className="object-cover" /></div>
      )}
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">{tipo.nombre}</h1>
        <p className="mt-3 text-neutral-600">Programas de posgrado disponibles en esta categoría.</p>
        {programas.contenido.length === 0 ? (
          <p className="mt-8 text-center text-neutral-500">No hay programas en este tipo.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programas.contenido.map(p => (
              <Link key={p.id} href={`/programas/${p.slug}`} className="group rounded-lg border bg-white p-6 transition-shadow hover:shadow-md">
                <div className="mb-4 h-32 rounded-md bg-gradient-to-br from-primario-100 to-primario-200 flex items-center justify-center">
                  <BookOpen className="h-10 w-10 text-primario-500" />
                </div>
                <h3 className="font-bold group-hover:text-primario-500">{p.nombre}</h3>
                {p.modalidad && <p className="mt-1 text-sm text-neutral-500">{p.modalidad}</p>}
                {p.duracionMeses && <div className="mt-2 flex items-center gap-1 text-xs text-neutral-400"><Clock className="h-3 w-3"/>{p.duracionMeses} meses</div>}
              </Link>
            ))}
          </div>
        )}
      </div>
    </DisenoPublico>
  );
}
