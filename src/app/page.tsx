import Link from "next/link";
import DisenoPublico from "./(publico)/layout";
import { BookOpen, GraduationCap, Award } from "lucide-react";

export default function PaginaInicio() {
  return (
    <DisenoPublico>
      <section className="bg-gradient-to-br from-primario-500 to-primario-700 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Posgrado de Excelencia
          </h1>
          <p className="mt-6 text-lg text-white/80">
            Formacion avanzada para lideres que transforman la sociedad a traves de la investigacion y la innovacion.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/programas"
              className="rounded-md bg-white px-6 py-3 font-medium text-primario-500 transition-colors hover:bg-neutral-100"
            >
              Ver Programas
            </Link>
            <Link
              href="/contacto"
              className="rounded-md border border-white px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              Contacto
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { icono: BookOpen, titulo: "Maestrias", descripcion: "Programas de maestria en diversas areas del conocimiento" },
              { icono: GraduationCap, titulo: "Doctorados", descripcion: "Formacion doctoral con enfoque en investigacion de alto impacto" },
              { icono: Award, titulo: "Diplomados", descripcion: "Especializaciones profesionales de corta duracion" },
            ].map((item) => (
              <div key={item.titulo} className="rounded-lg border p-8 text-center transition-shadow hover:shadow-md">
                <item.icono className="mx-auto h-12 w-12 text-primario-500" />
                <h3 className="mt-4 text-xl font-bold">{item.titulo}</h3>
                <p className="mt-2 text-neutral-600">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </DisenoPublico>
  );
}
