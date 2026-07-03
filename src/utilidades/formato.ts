export function formatoFecha(fecha: string | Date): string {
  return new Date(fecha).toLocaleDateString("es-PE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatoFechaCorta(fecha: string | Date): string {
  return new Date(fecha).toLocaleDateString("es-PE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}
