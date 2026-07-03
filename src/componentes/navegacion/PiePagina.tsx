import Link from "next/link";

export default function PiePagina() {
  return (
    <footer className="mt-auto border-t bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-primario-500">Posgrado</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Formacion de excelencia para profesionales que transforman el mundo.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900">Programas</h4>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600">
              <li><Link href="/programas" className="hover:text-primario-500">Maestrias</Link></li>
              <li><Link href="/programas" className="hover:text-primario-500">Doctorados</Link></li>
              <li><Link href="/programas" className="hover:text-primario-500">Diplomados</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900">Enlaces</h4>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600">
              <li><Link href="/noticias" className="hover:text-primario-500">Noticias</Link></li>
              <li><Link href="/eventos" className="hover:text-primario-500">Eventos</Link></li>
              <li><Link href="/docentes" className="hover:text-primario-500">Docentes</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-neutral-900">Contacto</h4>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600">
              <li>Av. Principal 123, Ciudad</li>
              <li>contacto@posgrado.edu</li>
              <li>+51 1 234 5678</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-xs text-neutral-500">
          &copy; {new Date().getFullYear()} Posgrado. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
