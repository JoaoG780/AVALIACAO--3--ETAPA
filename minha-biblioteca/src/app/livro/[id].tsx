import React from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useBooks } from '../../context/BooksContext';
import { STATUS_LABEL, StatusLeitura } from '../../types/book';
import { cores, espaco, raio } from '../../theme';
import BookCover from '../../components/BookCover';
import StatusBadge from '../../components/StatusBadge';
import StatusSelector from '../../components/StatusSelector';
import RatingStars from '../../components/RatingStars';
import AppButton from '../../components/AppButton';
import EmptyState from '../../components/EmptyState';

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/** Tela de detalhes: consulta, alteração rápida de status, compartilhamento e exclusão. */
export default function DetalhesLivroScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { buscarLivro, alterarStatus, excluirLivro } = useBooks();
  const livro = buscarLivro(id);

  if (!livro) {
    return (
      <EmptyState icone="help-circle-outline" titulo="Livro não encontrado" mensagem="Ele pode ter sido excluído.">
        <AppButton titulo="Voltar" onPress={() => router.back()} />
      </EmptyState>
    );
  }

  async function mudarStatus(status: StatusLeitura) {
    if (!livro || status === livro.status) return;
    try {
      await alterarStatus(livro.id, status);
    } catch (e) {
      Alert.alert('Erro', (e as Error).message);
    }
  }

  async function compartilhar() {
    if (!livro) return;
    const linhas = [
      `📚 ${livro.titulo}`,
      `Autor: ${livro.autor}`,
      `Gênero: ${livro.genero}`,
      livro.paginas ? `Páginas: ${livro.paginas}` : null,
      `Situação: ${STATUS_LABEL[livro.status]}`,
      livro.avaliacao ? `Minha nota: ${'★'.repeat(livro.avaliacao)}${'☆'.repeat(5 - livro.avaliacao)}` : null,
      livro.observacoes ? `\n"${livro.observacoes}"` : null,
      '\nCompartilhado pelo app Minha Biblioteca',
    ].filter(Boolean);
    try {
      await Share.share({ message: linhas.join('\n'), title: livro.titulo });
    } catch {
      Alert.alert('Indisponível', 'Não foi possível abrir o compartilhamento neste dispositivo.');
    }
  }

  function confirmarExclusao() {
    if (!livro) return;
    Alert.alert('Excluir livro', `Deseja excluir "${livro.titulo}"? Esta ação não pode ser desfeita.`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirLivro(livro.id);
            router.back();
          } catch (e) {
            Alert.alert('Erro', (e as Error).message);
          }
        },
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Stack.Screen options={{ title: livro.titulo }} />

      <View style={styles.topo}>
        <BookCover uri={livro.capaUri} titulo={livro.titulo} largura={120} />
        <View style={styles.topoInfo}>
          <Text style={styles.titulo}>{livro.titulo}</Text>
          <Text style={styles.autor}>{livro.autor}</Text>
          <StatusBadge status={livro.status} />
          {!!livro.avaliacao && <RatingStars valor={livro.avaliacao} tamanho={18} />}
        </View>
      </View>

      <View style={styles.secao}>
        <Linha rotulo="Gênero" valor={livro.genero} />
        <Linha rotulo="Páginas" valor={livro.paginas ? String(livro.paginas) : '—'} />
        <Linha rotulo="Cadastrado em" valor={formatarData(livro.criadoEm)} />
        <Linha rotulo="Atualizado em" valor={formatarData(livro.atualizadoEm)} />
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Alterar situação da leitura</Text>
        <StatusSelector valor={livro.status} onChange={mudarStatus} />
      </View>

      {!!livro.observacoes && (
        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Observações</Text>
          <Text style={styles.observacoes}>{livro.observacoes}</Text>
        </View>
      )}

      <View style={styles.acoes}>
        <AppButton
          titulo="Editar"
          icone="create-outline"
          onPress={() => router.push({ pathname: '/livro/editar/[id]', params: { id: livro.id } })}
        />
        <AppButton titulo="Compartilhar" icone="share-social-outline" variante="secundario" onPress={compartilhar} />
        <AppButton titulo="Excluir livro" icone="trash-outline" variante="perigo" onPress={confirmarExclusao} />
      </View>
    </ScrollView>
  );
}

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={styles.linha}>
      <Text style={styles.linhaRotulo}>{rotulo}</Text>
      <Text style={styles.linhaValor}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  conteudo: { padding: espaco.lg, gap: espaco.lg, paddingBottom: espaco.xl * 2 },
  topo: { flexDirection: 'row', gap: espaco.lg },
  topoInfo: { flex: 1, gap: espaco.sm, justifyContent: 'center' },
  titulo: { fontSize: 22, fontWeight: '800', color: cores.texto },
  autor: { fontSize: 16, color: cores.textoSecundario },
  secao: {
    backgroundColor: cores.superficie,
    borderRadius: raio.lg,
    padding: espaco.lg,
    gap: espaco.md,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  secaoTitulo: { fontSize: 15, fontWeight: '700', color: cores.texto },
  linha: { flexDirection: 'row', justifyContent: 'space-between', gap: espaco.md },
  linhaRotulo: { color: cores.textoSecundario, fontSize: 14 },
  linhaValor: { color: cores.texto, fontSize: 14, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  observacoes: { fontSize: 15, color: cores.texto, lineHeight: 22 },
  acoes: { gap: espaco.sm },
});
