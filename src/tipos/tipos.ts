export interface Programa {
  id: number; slug: string; nombre: string; descripcion: string;
  modalidad: string; duracionMeses: number; imagenPortadaUrl?: string; publicado: boolean;
}

export interface Facultad {
  id: number; slug: string; nombre: string; publicado: boolean;
}

export interface TipoPrograma {
  id: number; slug: string; nombre: string;
  cardImageUrl?: string; heroImageUrl?: string; publicado: boolean;
}

export interface Curso {
  id: number; nombre: string; creditos: number; categoria: string;
}

export interface ProgramaCurso {
  id: number; programaId: number; cursoId: number; cursoNombre: string;
  creditos: number; categoria: string; costo: number; semestre?: number;
}

export interface PaginaRespuesta<T> {
  contenido: T[]; pagina: number; tamanio: number;
  totalElementos: number; totalPaginas: number; ultima: boolean; primera: boolean;
}
