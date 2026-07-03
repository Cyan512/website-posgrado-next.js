import DisenoPublico from "@/src/app/(publico)/layout";
import { servicioProgramas, servicioCursos } from "@/src/servicios/servicios";
import { notFound } from "next/navigation";
import { BookOpen, Clock, Tag } from "lucide-react";

export default async function PaginaDetallePrograma({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let programa: Awaited<ReturnType<typeof servicioProgramas.obtenerPorSlug>>;
  let cursos: Awaited<ReturnType<typeof servicioCursos.listarPorPrograma>> = [];
  try { programa = await servicioProgramas.obtenerPorSlug(slug); } catch { notFound(); }
  try { cursos = await servicioCursos.listarPorPrograma(slug); } catch { cursos = []; }

  return (
    <DisenoPublico>
      <article className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-8 h-48 rounded-lg bg-gradient-to-br from-primario-100 to-primario-200 flex items-center justify-center">
          <BookOpen className="h-16 w-16 text-primario-500" />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900">{programa.nombre}</h1>
        <div className="mt-4 flex flex-wrap gap-4">
          {programa.modalidad && <span className="flex items-center gap-1 text-sm text-neutral-500"><Tag className="h-4 w-4" /> {programa.modalidad}</span>}
          {programa.duracionMeses && <span className="flex items-center gap-1 text-sm text-neutral-500"><Clock className="h-4 w-4" /> {programa.duracionMeses} meses</span>}
        </div>
        {programa.descripcion && (
          <div className="mt-8 prose max-w-none text-neutral-700 leading-relaxed">
            {programa.descripcion.split("\n").map((p, i) => <p key={i} className="mb-4">{p}</p>)}
          </div>
        )}

        {cursos.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-neutral-900">Plan de Estudios</h2>
            <div className="mt-4 overflow-hidden rounded-lg border">
              <table className="w-full text-sm">
                <thead className="bg-neutral-50"><tr><th className="px-4 py-3 text-left font-medium">Curso</th><th className="px-4 py-3 text-center font-medium">Créd.</th><th className="px-4 py-3 text-center font-medium">Cat.</th><th className="px-4 py-3 text-center font-medium">Sem.</th><th className="px-4 py-3 text-right font-medium">Costo</th></tr></thead>
                <tbody>{cursos.map(c => (
                  <tr key={c.id} className="border-t">
                    <td className="px-4 py-3">{c.cursoNombre}</td>
                    <td className="px-4 py-3 text-center">{c.creditos}</td>
                    <td className="px-4 py-3 text-center"><span className={`rounded px-2 py-0.5 text-xs font-medium ${c.categoria==='EE'?'bg-neutral-100 text-neutral-600':'bg-primario-100 text-primario-700'}`}>{c.categoria==='EE'?'Electivo':'Oblig.'}</span></td>
                    <td className="px-4 py-3 text-center">{c.semestre ?? '—'}</td>
                    <td className="px-4 py-3 text-right">S/ {c.costo.toFixed(2)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
      </article>
    </DisenoPublico>
  );
}
