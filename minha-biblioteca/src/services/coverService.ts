import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';

/**
 * Serviço de recursos nativos para a capa do livro:
 * câmera, galeria de imagens e armazenamento do arquivo no dispositivo.
 */

export type ResultadoCapa =
  | { tipo: 'ok'; uri: string }
  | { tipo: 'cancelado' }
  | { tipo: 'sem_permissao'; podePerguntarDeNovo: boolean }
  | { tipo: 'indisponivel'; mensagem: string };

const OPCOES: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [2, 3], // proporção de capa de livro
  quality: 0.7,
};

/** Pasta permanente onde as capas são guardadas (não é apagada como o cache). */
function pastaCapas(): Directory {
  const pasta = new Directory(Paths.document, 'capas');
  if (!pasta.exists) pasta.create({ intermediates: true, idempotent: true });
  return pasta;
}

/** Copia a imagem escolhida para a pasta do app e devolve o novo caminho. */
async function guardarImagem(uriOrigem: string): Promise<string> {
  try {
    const origem = new File(uriOrigem);
    const extensao = origem.extension || '.jpg';
    const destino = new File(pastaCapas(), `capa_${Date.now()}${extensao}`);
    await origem.copy(destino);
    return destino.uri;
  } catch {
    // Se a cópia falhar (ex.: plataforma web), usa o caminho original.
    return uriOrigem;
  }
}

export async function tirarFotoCapa(): Promise<ResultadoCapa> {
  try {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      return { tipo: 'sem_permissao', podePerguntarDeNovo: permissao.canAskAgain };
    }
    const resultado = await ImagePicker.launchCameraAsync(OPCOES);
    if (resultado.canceled || !resultado.assets?.length) return { tipo: 'cancelado' };
    return { tipo: 'ok', uri: await guardarImagem(resultado.assets[0].uri) };
  } catch (e) {
    // Ex.: simulador iOS sem câmera, ou dispositivo sem câmera.
    return {
      tipo: 'indisponivel',
      mensagem: 'A câmera não está disponível neste dispositivo. Tente escolher uma imagem da galeria.',
    };
  }
}

export async function escolherCapaDaGaleria(): Promise<ResultadoCapa> {
  try {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissao.granted) {
      return { tipo: 'sem_permissao', podePerguntarDeNovo: permissao.canAskAgain };
    }
    const resultado = await ImagePicker.launchImageLibraryAsync(OPCOES);
    if (resultado.canceled || !resultado.assets?.length) return { tipo: 'cancelado' };
    return { tipo: 'ok', uri: await guardarImagem(resultado.assets[0].uri) };
  } catch {
    return { tipo: 'indisponivel', mensagem: 'Não foi possível abrir a galeria de imagens.' };
  }
}

/** Apaga do dispositivo a imagem de uma capa que não é mais usada. */
export function apagarCapa(uri?: string): void {
  if (!uri || !uri.includes('/capas/')) return;
  try {
    const arquivo = new File(uri);
    if (arquivo.exists) arquivo.delete();
  } catch {
    // Ignora: arquivo já removido ou inacessível.
  }
}
