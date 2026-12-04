import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco, raio } from '../theme';

type Variante = 'primario' | 'secundario' | 'perigo';

interface AppButtonProps {
  titulo: string;
  onPress: () => void;
  variante?: Variante;
  icone?: keyof typeof Ionicons.glyphMap;
  carregando?: boolean;
  desabilitado?: boolean;
}

/** Botão padronizado do app, com variantes visuais e ícone opcional. */
export default function AppButton({
  titulo,
  onPress,
  variante = 'primario',
  icone,
  carregando = false,
  desabilitado = false,
}: AppButtonProps) {
  const estilo = estilosVariante[variante];
  const inativo = desabilitado || carregando;

  return (
    <Pressable
      onPress={onPress}
      disabled={inativo}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: estilo.fundo, borderColor: estilo.borda },
        pressed && styles.pressionado,
        inativo && styles.inativo,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={estilo.texto} />
      ) : (
        <View style={styles.conteudo}>
          {icone && <Ionicons name={icone} size={18} color={estilo.texto} />}
          <Text style={[styles.texto, { color: estilo.texto }]}>{titulo}</Text>
        </View>
      )}
    </Pressable>
  );
}

const estilosVariante: Record<Variante, { fundo: string; texto: string; borda: string }> = {
  primario: { fundo: cores.primaria, texto: cores.branco, borda: cores.primaria },
  secundario: { fundo: cores.superficie, texto: cores.primaria, borda: cores.primaria },
  perigo: { fundo: cores.superficie, texto: cores.erro, borda: cores.erro },
};

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: raio.md,
    borderWidth: 1.5,
    paddingHorizontal: espaco.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  conteudo: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm },
  texto: { fontSize: 16, fontWeight: '600' },
  pressionado: { opacity: 0.8 },
  inativo: { opacity: 0.5 },
});
