import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Livro, LivroFormData, StatusLeitura } from '../types/book';
import { carregarLivros, salvarLivros } from '../storage/bookStorage';
import { apagarCapa } from '../services/coverService';

/**
 * Estado global dos livros. Toda operação (cadastrar, alterar, excluir)
 * atualiza o useState — a interface re-renderiza automaticamente —
 * e em seguida grava a lista no AsyncStorage.
 */
interface BooksContextValue {
  livros: Livro[];
  carregando: boolean;
  erroCarregamento: string | null;
  adicionarLivro: (dados: LivroFormData) => Promise<Livro>;
  atualizarLivro: (id: string, dados: LivroFormData) => Promise<void>;
  alterarStatus: (id: string, status: StatusLeitura) => Promise<void>;
  excluirLivro: (id: string) => Promise<void>;
  buscarLivro: (id: string) => Livro | undefined;
  recarregar: () => Promise<void>;
}

const BooksContext = createContext<BooksContextValue | undefined>(undefined);

function gerarId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

/** Converte os dados do formulário nos campos do registro. */
function formParaCampos(dados: LivroFormData) {
  const paginas = parseInt(dados.paginas, 10);
  return {
    titulo: dados.titulo.trim(),
    autor: dados.autor.trim(),
    genero: dados.genero.trim(),
    paginas: Number.isFinite(paginas) && paginas > 0 ? paginas : undefined,
    status: dados.status,
    avaliacao: dados.avaliacao > 0 ? dados.avaliacao : undefined,
    observacoes: dados.observacoes.trim() || undefined,
    capaUri: dados.capaUri,
  };
}

export function BooksProvider({ children }: { children: ReactNode }) {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erroCarregamento, setErroCarregamento] = useState<string | null>(null);

  async function recarregar() {
    setCarregando(true);
    setErroCarregamento(null);
    try {
      setLivros(await carregarLivros());
    } catch {
      setErroCarregamento('Não foi possível carregar seus livros.');
    } finally {
      setCarregando(false);
    }
  }

  // Recupera os registros salvos ao iniciar o aplicativo.
  useEffect(() => {
    recarregar();
  }, []);

  /** Atualiza o estado e persiste. Se a gravação falhar, desfaz a alteração. */
  async function persistir(novaLista: Livro[]) {
    const anterior = livros;
    setLivros(novaLista);
    try {
      await salvarLivros(novaLista);
    } catch (e) {
      setLivros(anterior);
      throw new Error('Falha ao salvar os dados no dispositivo.');
    }
  }

  async function adicionarLivro(dados: LivroFormData): Promise<Livro> {
    const agora = new Date().toISOString();
    const novo: Livro = { id: gerarId(), ...formParaCampos(dados), criadoEm: agora, atualizadoEm: agora };
    await persistir([novo, ...livros]);
    return novo;
  }

  async function atualizarLivro(id: string, dados: LivroFormData) {
    const atual = livros.find((l) => l.id === id);
    if (!atual) throw new Error('Livro não encontrado.');
    const atualizado: Livro = { ...atual, ...formParaCampos(dados), atualizadoEm: new Date().toISOString() };
    await persistir(livros.map((l) => (l.id === id ? atualizado : l)));
    // Só apaga a foto antiga depois que a alteração foi salva com sucesso.
    if (atual.capaUri && atual.capaUri !== dados.capaUri) apagarCapa(atual.capaUri);
  }

  async function alterarStatus(id: string, status: StatusLeitura) {
    await persistir(
      livros.map((l) => (l.id === id ? { ...l, status, atualizadoEm: new Date().toISOString() } : l)),
    );
  }

  async function excluirLivro(id: string) {
    const alvo = livros.find((l) => l.id === id);
    await persistir(livros.filter((l) => l.id !== id));
    apagarCapa(alvo?.capaUri);
  }

  function buscarLivro(id: string) {
    return livros.find((l) => l.id === id);
  }

  return (
    <BooksContext.Provider
      value={{
        livros,
        carregando,
        erroCarregamento,
        adicionarLivro,
        atualizarLivro,
        alterarStatus,
        excluirLivro,
        buscarLivro,
        recarregar,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks(): BooksContextValue {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error('useBooks deve ser usado dentro de <BooksProvider>.');
  return ctx;
}
