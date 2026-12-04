/**
 * Tipos de dados do aplicativo Minha Biblioteca.
 */

/** Situação de leitura de um livro. */
export type StatusLeitura = 'quero_ler' | 'lendo' | 'lido';

/** Registro principal do aplicativo: um livro da biblioteca. */
export interface Livro {
  id: string;
  titulo: string;
  autor: string;
  genero: string;
  paginas?: number;
  status: StatusLeitura;
  /** Nota de 1 a 5 (opcional, normalmente usada quando o livro foi lido). */
  avaliacao?: number;
  observacoes?: string;
  /** Caminho local (file://) da foto da capa, salva na pasta de documentos do app. */
  capaUri?: string;
  criadoEm: string; // ISO 8601
  atualizadoEm: string; // ISO 8601
}

/** Dados preenchidos no formulário (antes de virar um Livro). */
export interface LivroFormData {
  titulo: string;
  autor: string;
  genero: string;
  paginas: string; // texto do TextInput; convertido para número ao salvar
  status: StatusLeitura;
  avaliacao: number; // 0 = sem avaliação
  observacoes: string;
  capaUri?: string;
}

/** Erros de validação por campo do formulário. */
export type ErrosFormulario = Partial<Record<keyof LivroFormData, string>>;

/** Filtro da listagem. */
export type FiltroStatus = 'todos' | StatusLeitura;

export const STATUS_LABEL: Record<StatusLeitura, string> = {
  quero_ler: 'Quero ler',
  lendo: 'Lendo',
  lido: 'Lido',
};

export const STATUS_ORDEM: StatusLeitura[] = ['quero_ler', 'lendo', 'lido'];
