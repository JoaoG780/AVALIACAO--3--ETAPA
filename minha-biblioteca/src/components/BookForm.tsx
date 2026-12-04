import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ErrosFormulario, LivroFormData } from '../types/book';
import { cores, espaco, raio } from '../theme';
import FormField from './FormField';
import StatusSelector from './StatusSelector';
import RatingStars from './RatingStars';
import CoverPicker from './CoverPicker';
import AppButton from './AppButton';

interface BookFormProps {
  valoresIniciais?: Partial<LivroFormData>;
  textoBotao: string;
  onSubmit: (dados: LivroFormData) => Promise<void>;
}

const VAZIO: LivroFormData = {
  titulo: '',
  autor: '',
  genero: '',
  paginas: '',
  status: 'quero_ler',
  avaliacao: 0,
  observacoes: '',
  capaUri: undefined,
};

/** Valida os campos obrigatórios e formatos. Retorna um objeto de erros por campo. */
export function validarLivro(dados: LivroFormData): ErrosFormulario {
  const erros: ErrosFormulario = {};
  if (!dados.titulo.trim()) erros.titulo = 'Informe o título do livro.';
  else if (dados.titulo.trim().length < 2) erros.titulo = 'O título deve ter pelo menos 2 caracteres.';

  if (!dados.autor.trim()) erros.autor = 'Informe o autor.';
  if (!dados.genero.trim()) erros.genero = 'Informe o gênero.';

  if (dados.paginas.trim()) {
    const n = Number(dados.paginas);
    if (!Number.isInteger(n) || n <= 0) erros.paginas = 'Use um número inteiro maior que zero.';
    else if (n > 20000) erros.paginas = 'Número de páginas muito alto.';
  }
  return erros;
}

/** Formulário de cadastro/edição reutilizado pelas telas "Novo livro" e "Editar livro". */
export default function BookForm({ valoresIniciais, textoBotao, onSubmit }: BookFormProps) {
  const [dados, setDados] = useState<LivroFormData>({ ...VAZIO, ...valoresIniciais });
  const [erros, setErros] = useState<ErrosFormulario>({});
  const [salvando, setSalvando] = useState(false);

  function alterar<K extends keyof LivroFormData>(campo: K, valor: LivroFormData[K]) {
    setDados((atual) => ({ ...atual, [campo]: valor }));
    // Limpa o erro do campo assim que o usuário corrige.
    if (erros[campo]) setErros((atual) => ({ ...atual, [campo]: undefined }));
  }

  async function enviar() {
    const encontrados = validarLivro(dados);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setSalvando(true);
    try {
      await onSubmit(dados);
    } finally {
      setSalvando(false);
    }
  }

  const temErros = Object.values(erros).some(Boolean);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <View style={styles.secao}>
          <CoverPicker uri={dados.capaUri} titulo={dados.titulo} onChange={(uri) => alterar('capaUri', uri)} />
        </View>

        <View style={styles.secao}>
          <FormField
            rotulo="Título"
            obrigatorio
            value={dados.titulo}
            onChangeText={(t) => alterar('titulo', t)}
            placeholder="Ex.: Dom Casmurro"
            erro={erros.titulo}
            maxLength={120}
          />
          <FormField
            rotulo="Autor"
            obrigatorio
            value={dados.autor}
            onChangeText={(t) => alterar('autor', t)}
            placeholder="Ex.: Machado de Assis"
            erro={erros.autor}
            maxLength={80}
          />
          <FormField
            rotulo="Gênero"
            obrigatorio
            value={dados.genero}
            onChangeText={(t) => alterar('genero', t)}
            placeholder="Ex.: Romance"
            erro={erros.genero}
            maxLength={40}
          />
          <FormField
            rotulo="Número de páginas"
            value={dados.paginas}
            onChangeText={(t) => alterar('paginas', t.replace(/[^0-9]/g, ''))}
            placeholder="Opcional"
            keyboardType="number-pad"
            erro={erros.paginas}
            maxLength={5}
          />
        </View>

        <View style={styles.secao}>
          <Text style={styles.rotulo}>Situação da leitura</Text>
          <StatusSelector valor={dados.status} onChange={(s) => alterar('status', s)} />

          <Text style={[styles.rotulo, { marginTop: espaco.md }]}>Avaliação</Text>
          <RatingStars valor={dados.avaliacao} tamanho={30} onChange={(v) => alterar('avaliacao', v)} />
        </View>

        <View style={styles.secao}>
          <FormField
            rotulo="Observações"
            value={dados.observacoes}
            onChangeText={(t) => alterar('observacoes', t)}
            placeholder="Anotações, citações favoritas, quem emprestou..."
            multiline
            maxLength={500}
          />
        </View>

        {temErros && (
          <View style={styles.aviso}>
            <Text style={styles.avisoTexto}>Corrija os campos destacados antes de salvar.</Text>
          </View>
        )}

        <Text style={styles.legenda}>* Campos obrigatórios</Text>
        <AppButton titulo={textoBotao} icone="checkmark" onPress={enviar} carregando={salvando} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  conteudo: { padding: espaco.lg, gap: espaco.lg, paddingBottom: espaco.xl * 2 },
  secao: {
    backgroundColor: cores.superficie,
    borderRadius: raio.lg,
    padding: espaco.lg,
    gap: espaco.md,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto },
  aviso: { backgroundColor: cores.erroFundo, padding: espaco.md, borderRadius: raio.md },
  avisoTexto: { color: cores.erro, fontWeight: '600', textAlign: 'center' },
  legenda: { fontSize: 12, color: cores.textoSecundario },
});
