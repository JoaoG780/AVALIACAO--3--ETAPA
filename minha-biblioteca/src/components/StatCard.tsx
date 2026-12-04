import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { cores, espaco, raio } from '../theme';

interface StatCardProps {
  rotulo: string;
  valor: number;
  cor?: string;
}

/** Indicador numérico exibido no topo da tela inicial. */
export default function StatCard({ rotulo, valor, cor = cores.primaria }: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={[styles.valor, { color: cor }]}>{valor}</Text>
      <Text style={styles.rotulo} numberOfLines={1}>
        {rotulo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: cores.superficie,
    borderRadius: raio.md,
    paddingVertical: espaco.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: cores.borda,
  },
  valor: { fontSize: 22, fontWeight: '800' },
  rotulo: { fontSize: 12, color: cores.textoSecundario, marginTop: 2 },
});
