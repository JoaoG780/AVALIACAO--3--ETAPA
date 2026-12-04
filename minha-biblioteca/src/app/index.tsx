import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBooks } from '../context/BooksContext';
import { FiltroStatus, Livro, STATUS_LABEL, STATUS_ORDEM } from '../types/book';
import { cores, coresStatus, espaco, raio } from '../theme';
import BookCard from '../components/BookCard';
import EmptyState from '../components/EmptyState';
import StatCard from '../components/StatCard';
import AppButton from '../components/AppButton';

/** Tela inicial: indicadores, busca, filtros e listagem dos livros (FlatList). */
export default function HomeScreen() {
  const router = useRouter();
  const { livros, carregando, erroCarregamento, recarregar, excluirLivro } = useBooks();
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<FiltroStatus>('todos');

  const contagem = useMemo(
    () => ({
      total: livros.length,
      quero_ler: livros.filter((l) => l.status === 'quero_ler').length,
      lendo: livros.filter((l) => l.status === 'lendo').length,
      lido: livros.filter((l) => l.status === 'lido').length,
    }),
    [livros],
  );

  const livrosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return livros.filter((l) => {
      if (filtro !== 'todos' && l.status !== filtro) return false;
      if (!termo) return true;
      return [l.titulo, l.autor, l.genero].some((c) => c.toLowerCase().includes(termo));
    });
  }, [livros, busca, filtro]);

  function abrirDetalhes(livro: Livro) {
    router.push({ pathname: '/livro/[id]', params: { id: livro.id } });
  }

  function confirmarExclusao(livro: Livro) {
    Alert.alert('Excluir livro', `Deseja excluir "${livro.titulo}" da sua biblioteca?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirLivro(livro.id);
          } catch (e) {
            Alert.alert('Erro', (e as Error).message);
          }
        },
      },
    ]);
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={cores.primaria} />
        <Text style={styles.carregandoTexto}>Carregando sua biblioteca...</Text>
      </View>
    );
  }

  if (erroCarregamento) {
    return (
      <EmptyState icone="alert-circle-outline" titulo="Ops!" mensagem={erroCarregamento}>
        <AppButton titulo="Tentar novamente" icone="refresh" onPress={recarregar} />
      </EmptyState>
    );
  }

  const cabecalho = (
    <View style={styles.cabecalho}>
      <View style={styles.marca}>
        <Ionicons name="library" size={28} color={cores.primaria} />
        <View>
          <Text style={styles.marcaTitulo}>Minha Biblioteca</Text>
          <Text style={styles.marcaSub}>Organize seus livros e leituras</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <StatCard rotulo="Total" valor={contagem.total} />
        <StatCard rotulo="Quero ler" valor={contagem.quero_ler} cor={coresStatus.quero_ler.texto} />
        <StatCard rotulo="Lendo" valor={contagem.lendo} cor={coresStatus.lendo.texto} />
        <StatCard rotulo="Lidos" valor={contagem.lido} cor={coresStatus.lido.texto} />
      </View>

      {livros.length > 0 && (
        <>
          <View style={styles.busca}>
            <Ionicons name="search" size={18} color={cores.textoSecundario} />
            <TextInput
              value={busca}
              onChangeText={setBusca}
              placeholder="Buscar por título, autor ou gênero"
              placeholderTextColor={cores.textoSecundario}
              style={styles.buscaInput}
              returnKeyType="search"
            />
            {!!busca && (
              <Pressable onPress={() => setBusca('')} hitSlop={8} accessibilityLabel="Limpar busca">
                <Ionicons name="close-circle" size={18} color={cores.textoSecundario} />
              </Pressable>
            )}
          </View>

          <View style={styles.filtros}>
            {(['todos', ...STATUS_ORDEM] as FiltroStatus[]).map((f) => {
              const ativo = filtro === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => setFiltro(f)}
                  style={[styles.chip, ativo && styles.chipAtivo]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: ativo }}
                >
                  <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>
                    {f === 'todos' ? 'Todos' : STATUS_LABEL[f]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={livrosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard livro={item} onPress={abrirDetalhes} onLongPress={confirmarExclusao} />
        )}
        ListHeaderComponent={cabecalho}
        ItemSeparatorComponent={() => <View style={{ height: espaco.sm }} />}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          livros.length === 0 ? (
            <EmptyState
              titulo="Sua estante está vazia"
              mensagem="Cadastre o primeiro livro tocando no botão + abaixo."
            />
          ) : (
            <EmptyState
              icone="search-outline"
              titulo="Nenhum livro encontrado"
              mensagem="Tente outro termo de busca ou mude o filtro."
            />
          )
        }
        ListFooterComponent={
          livros.length > 0 ? (
            <Text style={styles.dica}>Dica: toque e segure um livro para excluí-lo.</Text>
          ) : undefined
        }
      />

      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { transform: [{ scale: 0.95 }] }]}
        onPress={() => router.push('/livro/novo')}
        accessibilityRole="button"
        accessibilityLabel="Cadastrar novo livro"
      >
        <Ionicons name="add" size={32} color={cores.branco} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: espaco.md },
  carregandoTexto: { color: cores.textoSecundario },
  lista: { padding: espaco.lg, paddingBottom: 110 },
  cabecalho: { gap: espaco.md, marginBottom: espaco.md },
  marca: { flexDirection: 'row', alignItems: 'center', gap: espaco.md },
  marcaTitulo: { fontSize: 22, fontWeight: '800', color: cores.texto },
  marcaSub: { fontSize: 13, color: cores.textoSecundario },
  stats: { flexDirection: 'row', gap: espaco.sm },
  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.sm,
    backgroundColor: cores.superficie,
    borderRadius: raio.md,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingHorizontal: espaco.md,
  },
  buscaInput: { flex: 1, paddingVertical: espaco.md - 2, fontSize: 15, color: cores.texto },
  filtros: { flexDirection: 'row', gap: espaco.sm, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: espaco.md,
    paddingVertical: espaco.xs + 2,
    borderRadius: raio.pill,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  chipAtivo: { backgroundColor: cores.primaria, borderColor: cores.primaria },
  chipTexto: { fontSize: 13, color: cores.texto, fontWeight: '500' },
  chipTextoAtivo: { color: cores.branco, fontWeight: '700' },
  dica: { textAlign: 'center', color: cores.textoSecundario, fontSize: 12, marginTop: espaco.lg },
  fab: {
    position: 'absolute',
    right: espaco.xl,
    bottom: espaco.xl + 8,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});
