import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Livro } from '../types/book';
import { cores, espaco, raio } from '../theme';
import BookCover from './BookCover';
import StatusBadge from './StatusBadge';
import RatingStars from './RatingStars';

interface BookCardProps {
  livro: Livro;
  onPress: (livro: Livro) => void;
  onLongPress?: (livro: Livro) => void;
}

/** Item da FlatList: resumo de um livro. */
export default function BookCard({ livro, onPress, onLongPress }: BookCardProps) {
  return (
    <Pressable
      onPress={() => onPress(livro)}
      onLongPress={onLongPress ? () => onLongPress(livro) : undefined}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityLabel={`${livro.titulo}, de ${livro.autor}`}
    >
      <BookCover uri={livro.capaUri} titulo={livro.titulo} largura={56} />
      <View style={styles.info}>
        <Text style={styles.titulo} numberOfLines={2}>
          {livro.titulo}
        </Text>
        <Text style={styles.autor} numberOfLines={1}>
          {livro.autor}
        </Text>
        <Text style={styles.genero} numberOfLines={1}>
          {livro.genero}
          {livro.paginas ? ` · ${livro.paginas} págs.` : ''}
        </Text>
        <View style={styles.rodape}>
          <StatusBadge status={livro.status} />
          {!!livro.avaliacao && <RatingStars valor={livro.avaliacao} tamanho={13} />}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={cores.textoSecundario} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.md,
    backgroundColor: cores.superficie,
    borderRadius: raio.md,
    padding: espaco.md,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  info: { flex: 1, gap: 2 },
  titulo: { fontSize: 16, fontWeight: '700', color: cores.texto },
  autor: { fontSize: 14, color: cores.texto },
  genero: { fontSize: 13, color: cores.textoSecundario },
  rodape: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm, marginTop: espaco.xs },
});
