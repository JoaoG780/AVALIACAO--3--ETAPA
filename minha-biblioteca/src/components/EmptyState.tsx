import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco } from '../theme';

interface EmptyStateProps {
  icone?: keyof typeof Ionicons.glyphMap;
  titulo: string;
  mensagem: string;
  children?: React.ReactNode;
}

/** Mensagem exibida quando a lista está vazia ou ocorre um problema. */
export default function EmptyState({ icone = 'library-outline', titulo, mensagem, children }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={icone} size={56} color={cores.primaria} />
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
      {children && <View style={styles.acao}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: espaco.xl * 2, paddingHorizontal: espaco.xl, gap: espaco.sm },
  titulo: { fontSize: 18, fontWeight: '700', color: cores.texto, textAlign: 'center' },
  mensagem: { fontSize: 14, color: cores.textoSecundario, textAlign: 'center', lineHeight: 20 },
  acao: { marginTop: espaco.md, alignSelf: 'stretch' },
});
