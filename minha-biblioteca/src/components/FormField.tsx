import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { cores, espaco, raio } from '../theme';

interface FormFieldProps extends Omit<TextInputProps, 'style'> {
  rotulo: string;
  obrigatorio?: boolean;
  erro?: string;
}

/** Campo de texto com rótulo e mensagem de erro de validação. */
export default function FormField({ rotulo, obrigatorio, erro, ...inputProps }: FormFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>
        {rotulo}
        {obrigatorio && <Text style={styles.asterisco}> *</Text>}
      </Text>
      <TextInput
        placeholderTextColor={cores.textoSecundario}
        style={[styles.input, inputProps.multiline && styles.multilinha, !!erro && styles.inputErro]}
        accessibilityLabel={rotulo}
        {...inputProps}
      />
      {!!erro && <Text style={styles.erro}>{erro}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: espaco.xs },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto },
  asterisco: { color: cores.erro },
  input: {
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raio.md,
    paddingHorizontal: espaco.md,
    paddingVertical: espaco.md - 2,
    fontSize: 16,
    color: cores.texto,
  },
  multilinha: { minHeight: 96, textAlignVertical: 'top' },
  inputErro: { borderColor: cores.erro, backgroundColor: cores.erroFundo },
  erro: { fontSize: 13, color: cores.erro },
});
