import React, { useState } from 'react';
import { ActivityIndicator, Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores, espaco, raio } from '../theme';
import BookCover from './BookCover';
import { escolherCapaDaGaleria, ResultadoCapa, tirarFotoCapa } from '../services/coverService';

interface CoverPickerProps {
  uri?: string;
  titulo: string;
  onChange: (uri: string | undefined) => void;
}

/**
 * Recurso nativo: permite fotografar a capa com a câmera ou escolher
 * uma imagem da galeria. Trata permissão negada e recurso indisponível.
 */
export default function CoverPicker({ uri, titulo, onChange }: CoverPickerProps) {
  const [ocupado, setOcupado] = useState(false);

  function tratarResultado(resultado: ResultadoCapa, recurso: 'câmera' | 'galeria') {
    switch (resultado.tipo) {
      case 'ok':
        onChange(resultado.uri);
        break;
      case 'cancelado':
        break;
      case 'sem_permissao':
        Alert.alert(
          'Permissão necessária',
          `Para usar a ${recurso}, permita o acesso nas configurações do aparelho.` +
            (resultado.podePerguntarDeNovo ? '' : '\n\nA permissão foi negada anteriormente.'),
          [
            { text: 'Agora não', style: 'cancel' },
            { text: 'Abrir configurações', onPress: () => Linking.openSettings() },
          ],
        );
        break;
      case 'indisponivel':
        Alert.alert('Recurso indisponível', resultado.mensagem);
        break;
    }
  }

  async function executar(acao: () => Promise<ResultadoCapa>, recurso: 'câmera' | 'galeria') {
    setOcupado(true);
    try {
      tratarResultado(await acao(), recurso);
    } finally {
      setOcupado(false);
    }
  }

  function removerCapa() {
    Alert.alert('Remover capa', 'Deseja remover a foto da capa?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => onChange(undefined) },
    ]);
  }

  return (
    <View style={styles.container}>
      <View>
        <BookCover uri={uri} titulo={titulo || 'Livro'} largura={96} />
        {ocupado && (
          <View style={styles.sobreposicao}>
            <ActivityIndicator color={cores.branco} />
          </View>
        )}
      </View>

      <View style={styles.acoes}>
        <Text style={styles.rotulo}>Capa do livro</Text>
        <BotaoAcao icone="camera-outline" texto="Tirar foto" onPress={() => executar(tirarFotoCapa, 'câmera')} desabilitado={ocupado} />
        <BotaoAcao icone="images-outline" texto="Escolher da galeria" onPress={() => executar(escolherCapaDaGaleria, 'galeria')} desabilitado={ocupado} />
        {uri && <BotaoAcao icone="trash-outline" texto="Remover capa" onPress={removerCapa} perigo desabilitado={ocupado} />}
      </View>
    </View>
  );
}

interface BotaoAcaoProps {
  icone: keyof typeof Ionicons.glyphMap;
  texto: string;
  onPress: () => void;
  perigo?: boolean;
  desabilitado?: boolean;
}

function BotaoAcao({ icone, texto, onPress, perigo, desabilitado }: BotaoAcaoProps) {
  const cor = perigo ? cores.erro : cores.primaria;
  return (
    <Pressable
      onPress={onPress}
      disabled={desabilitado}
      style={({ pressed }) => [styles.botao, pressed && { opacity: 0.7 }, desabilitado && { opacity: 0.5 }]}
      accessibilityRole="button"
    >
      <Ionicons name={icone} size={18} color={cor} />
      <Text style={[styles.botaoTexto, { color: cor }]}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: espaco.lg, alignItems: 'center' },
  sobreposicao: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: raio.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acoes: { flex: 1, gap: espaco.xs },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto, marginBottom: espaco.xs },
  botao: { flexDirection: 'row', alignItems: 'center', gap: espaco.sm, paddingVertical: espaco.sm },
  botaoTexto: { fontSize: 15, fontWeight: '600' },
});
