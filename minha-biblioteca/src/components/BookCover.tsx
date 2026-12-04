import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, raio } from '../theme';

interface BookCoverProps {
  uri?: string;
  titulo: string;
  largura: number;
}

/**
 * Mostra a foto da capa. Se não houver foto (ou o arquivo não carregar),
 * desenha uma capa generica com a inicial do título.
 */
export default function BookCover({ uri, titulo, largura }: BookCoverProps) {
  const [falhou, setFalhou] = useState(false);

  // Se a imagem mudar, tenta carregar novamente.
  useEffect(() => setFalhou(false), [uri]);
  const altura = Math.round(largura * 1.5);
  const tamanho = { width: largura, height: altura };

  if (uri && !falhou) {
    return (
      <Image
        source={{ uri }}
        style={[styles.capa, tamanho]}
        onError={() => setFalhou(true)}
        accessibilityLabel={`Capa do livro ${titulo}`}
      />
    );
  }

  return (
    <View style={[styles.capa, styles.generica, tamanho]}>
      <Ionicons name="book" size={largura * 0.35} color={cores.primariaClara} />
      <Text style={[styles.inicial, { fontSize: largura * 0.22 }]} numberOfLines={1}>
        {titulo.trim().charAt(0).toUpperCase() || '?'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  capa: { borderRadius: raio.sm, backgroundColor: cores.borda },
  generica: {
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inicial: { color: cores.branco, fontWeight: '700', marginTop: 2 },
});
