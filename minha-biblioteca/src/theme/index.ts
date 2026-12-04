import { StatusLeitura } from '../types/book';

/** Paleta e medidas padronizadas usadas em todo o app. */
export const cores = {
  fundo: '#F6F1E9',
  superficie: '#FFFFFF',
  primaria: '#7A3E2B', // tom de couro / encadernação
  primariaClara: '#F1E2D8',
  texto: '#2B211C',
  textoSecundario: '#6F625A',
  borda: '#E3D8CC',
  erro: '#B3261E',
  erroFundo: '#FDECEA',
  sucesso: '#2E7D4F',
  branco: '#FFFFFF',
  estrela: '#E0A526',
};

export const coresStatus: Record<StatusLeitura, { fundo: string; texto: string }> = {
  quero_ler: { fundo: '#E8EEF7', texto: '#2F4F7F' },
  lendo: { fundo: '#FFF1D6', texto: '#8A5A00' },
  lido: { fundo: '#E2F2E8', texto: '#2E7D4F' },
};

export const espaco = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const raio = { sm: 6, md: 10, lg: 16, pill: 999 };
