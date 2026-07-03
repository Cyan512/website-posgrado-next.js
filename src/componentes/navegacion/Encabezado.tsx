import Link from "next/link";

const enlaces = [
  { etiqueta: "Inicio", ruta: "/" },
  { etiqueta: "Facultades", ruta: "/facultades" },
  { etiqueta: "Tipos", ruta: "/tipos-programa" },
  { etiqueta: "Programas", ruta: "/programas" },
];

export default function Encabezado() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-primario-500">Posgrado</Link>
        <nav className="hidden items-center gap-6 md:flex">
          {enlaces.map((enlace) => (
            <Link key={enlace.ruta} href={enlace.ruta} className="text-sm text-neutral-600 transition-colors hover:text-primario-500">{enlace.etiqueta}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
