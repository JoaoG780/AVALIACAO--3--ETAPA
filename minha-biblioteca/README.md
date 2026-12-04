# 📚 Minha Biblioteca

Aplicativo móvel desenvolvido com **React Native**, **TypeScript** e **Expo (SDK 58)** para organizar uma biblioteca pessoal: cadastrar livros, fotografar a capa com a câmera do celular, acompanhar a situação de leitura e avaliar cada obra.

## Finalidade

Permitir que o leitor mantenha um registro dos seus livros (título, autor, gênero, páginas, situação de leitura, nota e observações), com a **foto da capa** tirada pela câmera exibida na listagem e nos detalhes de cada livro. Os dados ficam salvos no aparelho e continuam disponíveis depois que o app é fechado.

## Funcionalidades implementadas

| Requisito | Onde está |
|---|---|
| Nome e identificação do app | Cabeçalho da tela inicial e título da navegação |
| Cadastro com formulário (título, autor, gênero, páginas, situação, nota, observações, capa) | `src/app/livro/novo.tsx` + `src/components/BookForm.tsx` |
| Validação dos campos obrigatórios (título, autor, gênero) e do nº de páginas | `validarLivro()` em `BookForm.tsx` |
| Listagem com **FlatList**, busca e filtro por situação | `src/app/index.tsx` |
| Consulta das informações (tela de detalhes) | `src/app/livro/[id].tsx` |
| Alteração: edição completa do livro **e** troca rápida da situação de leitura | `src/app/livro/editar/[id].tsx` e `StatusSelector` na tela de detalhes |
| Exclusão (botão na tela de detalhes ou toque longo na lista), com confirmação | `[id].tsx` e `index.tsx` |
| Atualização automática da interface (estado com `useState` em um Context) | `src/context/BooksContext.tsx` |
| Indicadores (total, quero ler, lendo, lidos) | `StatCard` na tela inicial |
| Mensagens de sucesso, erro, lista vazia e “nenhum resultado” | `Alert` nas telas + `EmptyState` |
| Compartilhamento das informações do livro (extra) | `Share` na tela de detalhes |

## Persistência de dados

**AsyncStorage** (`@react-native-async-storage/async-storage`).

- Todos os livros são gravados como JSON na chave `@minha_biblioteca/livros` (`src/storage/bookStorage.ts`).
- Ao abrir o app, os registros são recuperados automaticamente (`useEffect` no `BooksProvider`).
- Cadastros, alterações e exclusões são gravados imediatamente; se a gravação falhar, a alteração é desfeita na tela e uma mensagem de erro é exibida.
- As **fotos das capas** são copiadas para a pasta permanente de documentos do app (`expo-file-system`), pois a foto da câmera fica inicialmente em uma pasta de cache que o sistema pode limpar. A foto é apagada do aparelho quando o livro é excluído ou a capa é trocada.

## Recurso nativo: câmera

Implementado com **expo-image-picker** (`src/services/coverService.ts` e `src/components/CoverPicker.tsx`).

- No cadastro/edição, o botão **“Tirar foto”** abre a câmera para fotografar a capa, com recorte na proporção 2:3.
- A foto aparece no formulário, no card de cada livro da listagem e em tamanho maior na tela de detalhes.
- Também é possível **escolher da galeria** ou **remover a capa**.
- Tratamento de situações especiais:
  - **Permissão negada:** mensagem explicativa com o botão “Abrir configurações”.
  - **Câmera indisponível** (ex.: simulador sem câmera): aviso sugerindo usar a galeria.
  - **Imagem não encontrada/corrompida:** é exibida uma capa genérica com a inicial do título.

## Navegação

**Expo Router** com navegação em pilha (Stack):

| Tela | Rota | Finalidade |
|---|---|---|
| Início | `/` | Indicadores, busca, filtros e lista dos livros |
| Novo livro | `/livro/novo` | Formulário de cadastro (modal) |
| Detalhes | `/livro/[id]` | Consulta, troca de situação, compartilhar, excluir |
| Editar livro | `/livro/editar/[id]` | Formulário de edição |

## Estrutura do projeto

```
src/
├── app/                    # Telas (rotas do Expo Router)
│   ├── _layout.tsx         # Stack + Provider
│   ├── index.tsx           # Tela inicial / listagem
│   └── livro/
│       ├── novo.tsx
│       ├── [id].tsx
│       └── editar/[id].tsx
├── components/             # Componentes reutilizáveis (.tsx, com props tipadas)
│   ├── AppButton.tsx  BookCard.tsx  BookCover.tsx  BookForm.tsx
│   ├── CoverPicker.tsx  EmptyState.tsx  FormField.tsx
│   └── RatingStars.tsx  StatCard.tsx  StatusBadge.tsx  StatusSelector.tsx
├── context/BooksContext.tsx  # Estado global (useState) + operações CRUD
├── services/coverService.ts  # Câmera, galeria e arquivos das capas
├── storage/bookStorage.ts    # Persistência com AsyncStorage
├── theme/index.ts            # Cores, espaçamentos e raios padronizados
└── types/book.ts             # Tipos TypeScript (Livro, LivroFormData...)
```

## Instalação e execução

Pré-requisitos: **Node.js 20 ou superior** e o app **Expo Go** (compatível com o SDK 58) instalado no celular.

```bash
# 1. Entrar na pasta do projeto
cd minha-biblioteca

# 2. Instalar as dependências
npm install

# 3. Iniciar o servidor de desenvolvimento
npx expo start
```

4. Escaneie o QR Code exibido no terminal com o **Expo Go** (Android) ou com a câmera (iOS).
5. Para testar a câmera, use um **celular físico** (emuladores normalmente não têm câmera real).

Outros comandos:

```bash
npm run android     # abre no emulador Android
npm run ios         # abre no simulador iOS (macOS)
npm run typecheck   # verifica os tipos TypeScript
```

## Bibliotecas adicionais

| Biblioteca | Uso |
|---|---|
| `expo-router` | Navegação entre telas (Stack) |
| `@react-native-async-storage/async-storage` | Persistência dos registros |
| `expo-image-picker` | Câmera e galeria para a capa do livro |
| `expo-file-system` | Guardar a foto da capa em pasta permanente do app |
| `@expo/vector-icons` | Ícones (Ionicons) |
| `react-native-safe-area-context`, `react-native-screens` | Dependências do Expo Router |
| `expo-constants`, `expo-linking`, `expo-status-bar` | Utilitários do Expo |

## Roteiro de demonstração

1. Abrir o app → lista vazia com mensagem orientando o cadastro.
2. Tocar em **+** → tentar salvar vazio (validação) → preencher, **tirar foto da capa** e cadastrar.
3. Ver o livro na lista com a capa e os indicadores atualizados.
4. Abrir os detalhes → trocar a situação para “Lendo” → **Editar** e alterar um campo.
5. Excluir um livro (botão na tela de detalhes ou toque longo na lista).
6. Fechar o app completamente e reabrir → os livros e as capas continuam lá.
7. Negar a permissão da câmera para mostrar o tratamento do erro.
