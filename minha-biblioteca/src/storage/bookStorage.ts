import AsyncStorage from '@react-native-async-storage/async-storage';
import { Livro } from '../types/book';

/**
 * Camada de persistência: todos os livros ficam salvos no AsyncStorage
 * como um array JSON sob uma única chave.
 */
const CHAVE = '@minha_biblioteca/livros';

export async function carregarLivros(): Promise<Livro[]> {
  const json = await AsyncStorage.getItem(CHAVE);
  if (!json) return [];
  try {
    const dados = JSON.parse(json);
    return Array.isArray(dados) ? (dados as Livro[]) : [];
  } catch {
    // Dados corrompidos: começa com lista vazia em vez de travar o app.
    return [];
  }
}

export async function salvarLivros(livros: Livro[]): Promise<void> {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(livros));
}
