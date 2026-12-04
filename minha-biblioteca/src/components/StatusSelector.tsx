import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { STATUS_LABEL, STATUS_ORDEM, StatusLeitura } from '../types/book';
import { cores, coresStatus, espaco, raio } from '../theme';

interface StatusSelectorProps {
  valor: StatusLeitura;
  onChange: (status: StatusLeitura) => void;
}

/** Seletor segmentado da situação de leitura. */
export default function StatusSelector({ valor, onChange }: StatusSelectorProps) {
  return (
    <View style={styles.linha}>
      {STATUS_ORDEM.map((status) => {
        const ativo = status === valor;
        const cor = coresStatus[status];
        return (
          <Pressable
            key={status}
            onPress={() => onChange(status)}
            accessibilityRole="radio"
            accessibilityState={{ selected: ativo }}
            style={[
              styles.opcao,
              ativo && { backgroundColor: cor.fundo, borderColor: cor.texto },
            ]}
          >
            <Text style={[styles.texto, ativo && { color: cor.texto, fontWeight: '700' }]}>
              {STATUS_LABEL[status]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  linha: { flexDirection: 'row', gap: espaco.sm },
  opcao: {
    flex: 1,
    paddingVertical: espaco.sm + 2,
    borderRadius: raio.md,
    borderWidth: 1.5,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    alignItems: 'center',
  },
  texto: { fontSize: 14, color: cores.textoSecundario, fontWeight: '500' },
});
