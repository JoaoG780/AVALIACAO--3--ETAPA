import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { STATUS_LABEL, StatusLeitura } from '../types/book';
import { coresStatus, espaco, raio } from '../theme';

interface StatusBadgeProps {
  status: StatusLeitura;
}

/** Etiqueta colorida com a situação de leitura do livro. */
export default function StatusBadge({ status }: StatusBadgeProps) {
  const cor = coresStatus[status];
  return (
    <View style={[styles.badge, { backgroundColor: cor.fundo }]}>
      <Text style={[styles.texto, { color: cor.texto }]}>{STATUS_LABEL[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: espaco.sm + 2,
    paddingVertical: 3,
    borderRadius: raio.pill,
  },
  texto: { fontSize: 12, fontWeight: '700' },
});
