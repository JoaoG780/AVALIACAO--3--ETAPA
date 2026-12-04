import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../theme';

interface RatingStarsProps {
  valor: number; // 0 a 5
  tamanho?: number;
  /** Se informado, as estrelas ficam clicáveis (modo edição). */
  onChange?: (valor: number) => void;
}

/** Avaliação de 1 a 5 estrelas, somente leitura ou editável. */
export default function RatingStars({ valor, tamanho = 18, onChange }: RatingStarsProps) {
  return (
    <View style={styles.linha}>
      {[1, 2, 3, 4, 5].map((n) => {
        const icone = (
          <Ionicons name={n <= valor ? 'star' : 'star-outline'} size={tamanho} color={cores.estrela} />
        );
        if (!onChange) return <View key={n}>{icone}</View>;
        return (
          <Pressable
            key={n}
            hitSlop={6}
            accessibilityLabel={`${n} estrela${n > 1 ? 's' : ''}`}
            // Tocar na estrela já selecionada remove a avaliação.
            onPress={() => onChange(n === valor ? 0 : n)}
          >
            {icone}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', gap: 4 },
});
