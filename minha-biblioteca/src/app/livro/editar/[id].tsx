import React from 'react';
import { Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useBooks } from '../../../context/BooksContext';
import { LivroFormData } from '../../../types/book';
import BookForm from '../../../components/BookForm';
import EmptyState from '../../../components/EmptyState';

/** Tela de edição: reaproveita o BookForm preenchido com os dados atuais. */
export default function EditarLivroScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { buscarLivro, atualizarLivro } = useBooks();
  const livro = buscarLivro(id);

  if (!livro) {
    return <EmptyState icone="help-circle-outline" titulo="Livro não encontrado" mensagem="Ele pode ter sido excluído." />;
  }

  const valoresIniciais: LivroFormData = {
    titulo: livro.titulo,
    autor: livro.autor,
    genero: livro.genero,
    paginas: livro.paginas ? String(livro.paginas) : '',
    status: livro.status,
    avaliacao: livro.avaliacao ?? 0,
    observacoes: livro.observacoes ?? '',
    capaUri: livro.capaUri,
  };

  async function salvar(dados: LivroFormData) {
    try {
      await atualizarLivro(id, dados);
      Alert.alert('Alterações salvas', 'Os dados do livro foram atualizados.');
      router.back();
    } catch (e) {
      Alert.alert('Erro ao salvar', (e as Error).message);
    }
  }

  return <BookForm valoresIniciais={valoresIniciais} textoBotao="Salvar alterações" onSubmit={salvar} />;
}
