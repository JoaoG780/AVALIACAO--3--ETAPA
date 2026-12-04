import React from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useBooks } from '../../context/BooksContext';
import { LivroFormData } from '../../types/book';
import BookForm from '../../components/BookForm';

/** Tela de cadastro de um novo livro. */
export default function NovoLivroScreen() {
  const router = useRouter();
  const { adicionarLivro } = useBooks();

  async function salvar(dados: LivroFormData) {
    try {
      const livro = await adicionarLivro(dados);
      Alert.alert('Livro cadastrado!', `"${livro.titulo}" foi adicionado à sua biblioteca.`);
      router.back();
    } catch (e) {
      Alert.alert('Erro ao salvar', (e as Error).message);
    }
  }

  return <BookForm textoBotao="Cadastrar livro" onSubmit={salvar} />;
}
