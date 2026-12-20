---
## layout: default

<div align="center">
  <img src="images/extension-logo.png" alt="PawnForge Logo" width="150" />
</div>

<h1 align="center" style="border-bottom: none; margin-bottom: 0;">PawnForge: AMX Mod X Studio</h1>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge">
    <img alt="Visual Studio Marketplace Version" src="https://img.shields.io/visual-studio-marketplace/v/iceeedR.pawnforge?style=for-the-badge&color=2ea043">
  </a>
  <a href="https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge">
    <img alt="Visual Studio Marketplace Installs" src="https://img.shields.io/visual-studio-marketplace/i/iceeedR.pawnforge?style=for-the-badge&color=22c55e">
  </a>
  <a href="https://open-vsx.org/extension/iceeedR/pawnforge">
    <img alt="Open VSX Installs" src="https://img.shields.io/open-vsx/dt/iceeedR/pawnforge?style=for-the-badge&color=22c55e">
  </a>
</p>

<div style="background-color: rgba(34, 197, 94, 0.1); border-left: 4px solid #22c55e; padding: 15px; margin: 20px 0; border-radius: 4px;">
  <strong style="color: #22c55e;">🛡️ PawnForge:</strong> Modern, high-performance development suite and compiler toolchain for AMX Mod X scripting in Visual Studio Code.
</div>

---

<p align="center">
  <a href="/amxxpawn-language/">Página Inicial</a> | 
  <a href="/amxxpawn-language/CHANGELOG.html">Histórico de Mudanças</a>
</p>

This project revives and modernizes the development experience for **AMX Mod X** scripters. If you love creating plugins for Half-Life, Counter-Strike 1.6, and other GoldSrc mods but miss modern tools, this extension is for you.

It transforms VS Code into a powerful IDE for Pawn, bringing features that were previously exclusive to newer languages.

## ✨ What's New (v1.6.1)
### Added
- **Conversão Automática de `//` para Comentário de Bloco (`/* ... */`) em Chamadas Multi-Linha**: Ao comentar a primeira linha de uma chamada de função multi-linha (como `log_to_file(\n ... \n);`) digitando `//` manualmente ou usando o atalho de comentar linha (`Ctrl+/` / `Ctrl+;`), a extensão envolve automaticamente toda a chamada com `/* ... */` até o parêntese `)` (e `;` opcional) de fechamento, evitando quebras de compilação causadas por linhas de argumentos órfãs.
- * **Automatic `//` to Block Comment (`/* ... */`) Conversion on Multi-Line Function Calls**: Commenting the first line of a multi-line function call (such as `log_to_file(\n ... \n);`) either by typing `//` manually or via the Toggle Line Comment shortcut (`Ctrl+/` / `Ctrl+;`) now automatically wraps the entire call in `/* ... */` up to its closing `)` (and optional `;`), preventing compilation errors caused by orphaned argument lines.*
- **Remoção Automática do Fechamento `*/` ao Descomentar a Primeira Linha**: Ao descomentar o início da chamada multi-linha — seja usando novamente o atalho `Ctrl+/` (que reverte `// /*` automaticamente) ou removendo `/*` manualmente (por seleção ou caractere por caractere com `Backspace`/`Delete`) — o delimitador ` */` correspondente da linha final é removido de forma simétrica, restaurando a chamada original intacta.
- * **Automatic Closing `*/` Removal when Uncommenting the First Line**: Uncommenting the start of a multi-line call — either via `Ctrl+/` (automatically reverting `// /*`) or by manually removing `/*` (via selection delete or character-by-character `Backspace`/`Delete`) — symmetrically removes the matching ` */` on the closing line, restoring the original call cleanly.*

### Performance & Reliability
- **Proteções Semânticas para Chamadas Multi-Linha e Casos de Borda**: O analisador (`multiline-comment`) respeita strings com escapes Pawn (`^"`) e C (`\"`), chamadas aninhadas nos argumentos, comentários `//` ou segunda instrução após `);` na linha final, além de ignorar com segurança `Undo`/`Redo`, chamadas de linha única, parênteses não fechados, blocos `/* ... */` internos ou externos, estruturas de controle (`if`/`for`/`while`/`switch`), declarações de função (`public`/`stock`/`native`/`forward` ou seguidas de `{`) e expressões continuadas sem `;`.
- * **Semantic Safeguards for Multi-Line Calls & Edge Cases**: The analyzer (`multiline-comment`) respects Pawn (`^"`) and C (`\"`) escaped strings, nested argument calls, trailing `//` comments or chained statements after `);`, while safely ignoring `Undo`/`Redo`, single-line calls, unclosed parentheses, inner or enclosing `/* ... */` blocks, control flow statements (`if`/`for`/`while`/`switch`), function declarations (`public`/`stock`/`native`/`forward` or brace-followed headers), and non-terminated expressions.*

---

## ✨ What's New (v1.5.9)
> 💡 **Agradecimentos especiais / Special thanks:** [@iXP0Mt](https://github.com/iXP0Mt) pelo reporte detalhado e feedback valioso na [Issue #1](https://github.com/NiceFeatures/pawnforge-vscode/issues/1)!

### Added
- **Suporte a "Go To References" (`Shift+F12`) entre Arquivos `.inc` sem abrir `.sma` previamente**: O Language Server agora descobre recursivamente todos os arquivos `.inc` e `.sma` do workspace (`findWorkspaceFiles`), permitindo encontrar referências de funções, variáveis e constantes mesmo com apenas um cabeçalho `.inc` aberto isoladamente no editor.
- * **"Go To References" (`Shift+F12`) across `.inc` files without opening `.sma`**: The Language Server now recursively discovers all `.inc` and `.sma` workspace files (`findWorkspaceFiles`), resolving symbol references across headers even when opening an `.inc` file in isolation.*
- **Navegação Interativa e Busca de Referências com `Ctrl+Click` na Definição de Símbolos**: `doDefinition` agora retorna a localização válida do símbolo mesmo quando o cursor estiver na própria linha de sua definição. Em conjunto com a configuração `editor.gotoLocation.alternativeDefinitionCommand` definida para `editor.action.goToReferences`, dar `Ctrl+Click` direto na definição de uma função, variável global ou constante abre instantaneamente todas as suas referências no workspace.
- * **Interactive `Ctrl+Click` Navigation on Symbol Definitions**: `doDefinition` now returns a valid location even when invoked directly on the symbol's declaration line. Coupled with `editor.gotoLocation.alternativeDefinitionCommand` set to `editor.action.goToReferences`, pressing `Ctrl+Click` directly on a definition immediately opens all its workspace references.*

### Fixed
- **Exclusão da Definição quando Invocado na Própria Linha de Definição**: Ao acionar "Go to References" (ou `Ctrl+Click`) na linha de definição de um símbolo, a definição em si é automaticamente omitida da lista de resultados, exibindo exclusivamente os locais reais de chamada/uso (eliminando redundância). Quando acionado a partir de um ponto de chamada/uso, a definição original continua presente nos resultados juntamente com os demais usos.
- * **Definition Exclusion when Invoked on Definition Line**: When invoking "Go to References" (or `Ctrl+Click`) from a symbol's definition line, the definition itself is omitted from the reference list, showing only actual call/usage sites. When invoked from a call site, the definition is preserved in the results alongside usages.*
- **Isolamento Estrito de Escopo para Referências de Variáveis Locais**: A busca de referências para variáveis locais foi restrita estritamente ao escopo da função onde a variável foi declarada (`scopeStartLine`..`scopeEndLine`), eliminando falsos positivos com variáveis de mesmo nome em outras funções ou arquivos. Além disso, se invocado na linha de declaração da variável local, a linha de declaração é omitida dos resultados.
- * **Strict Scope Isolation for Local Variable References**: References for local variables are now strictly bounded to their enclosing function's body (`scopeStartLine`..`scopeEndLine`), preventing collision with same-named local variables in other functions or files. Additionally, invoking on the declaration line omits the declaration itself.*

### Performance & Reliability
- **Pré-filtro de String Instantâneo na Busca de Referências no Workspace**: Antes de executar expressões regulares e quebras de linha em arquivos candidatos, o Language Server aplica uma checagem rápida com `targetContent.includes(identifier)`, alcançando latência média de apenas 0.39 ms por consulta em workspaces com centenas de arquivos.
- * **Instant String Pre-filtering for Workspace References**: Before applying regex and line splitting across candidate workspace files, the Language Server performs a fast `targetContent.includes(identifier)` check, achieving sub-millisecond reference lookup latency (~0.39 ms).*
- **Cache Reativo de Arquivos do Workspace para Referências**: Os caminhos de arquivos do workspace (`.sma` e `.inc`) são mantidos em memória e invalidados automaticamente com reatividade a mudanças no disco (`onDidChangeWatchedFiles`, `onDidChangeConfiguration` e `reparseAll`).
- * **Reactive Workspace File Cache for References**: Workspace file paths (`.sma` and `.inc`) are cached in-memory and reactively invalidated upon filesystem events (`onDidChangeWatchedFiles`, `onDidChangeConfiguration`, and `reparseAll`).*

---

## ✨ What's New (v1.5.8)
### Fixed
- **Detecção e Diagnósticos de Erros Fatais do Compilador (`fatal error`)**: O compilador agora reporta erros fatais (`fatal error 100`) diretamente na aba de Problemas e marcadores inline no editor.
- * **Compiler Fatal Error Diagnostics (`fatal error`)**: Fatal errors (`fatal error 100`) are now captured and displayed in the Problems panel and as inline error decorations.*
- **Invalidação Reativa do Cache de Símbolos (`cachedSymbols`)**: Modificações em includes `.inc` abertos no editor são sincronizadas em tempo real com arquivos dependentes `.sma`.
- * **Reactive Symbol Cache Invalidation (`cachedSymbols`)**: Editing `.inc` headers in the editor now updates IntelliSense in dependent `.sma` files in real time.*
- **Prevenção de Falhas no Gerenciador de Dependências**: Remoção de dependências agora é tolerante a falhas, eliminando riscos de exceções não tratadas e crash do LSP.
- * **Dependency Manager Fault Tolerance**: Dependency removals are now fail-safe, eliminating uncaught exceptions and preventing Language Server crashes.*
- **Filtro de Linguagem em Eventos do Extension Host**: Digitação em arquivos não-Pawn (Markdown, JSON, TypeScript) não dispara mais limpezas desnecessárias de decorações do PawnForge.
- * **Extension Host Language Event Filtering**: Typing in non-Pawn files no longer triggers unnecessary PawnForge decoration updates.*
- **Permissão de Execução Automática no Linux (`chmod +x`)**: Compilador baixado automaticamente no Linux agora recebe permissão de execução imediata.
- * **Automatic Linux Execution Permissions (`chmod +x`)**: Auto-downloaded compiler binaries on Linux are automatically granted execution permissions.*
- **Prevenção de ReDoS no Parser**: Expressões regulares de mascaramento de strings foram convertidas para padrões estritamente lineares sem backtracking.
- * **ReDoS Parser Protection**: String-masking regular expressions were rewritten into linear patterns without exponential backtracking.*
- **Suporte às Variáveis Padrão `${workspaceFolder}`**: Caminhos de include e de compilador agora suportam a variável `${workspaceFolder}` e `${workspaceFolderBasename}`.
- * **Support for `${workspaceFolder}` Variables**: Configured include and compiler paths now support `${workspaceFolder}` and `${workspaceFolderBasename}`.*
- **Isolamento de Variáveis em Loops `for`**: Declarações locais em loops `for` agora exibem rótulos limpos no hover sem a sintaxe do loop embutida.
- * **Clean Local Variable Labels in `for` Loops**: Local variable hover in `for` loops now displays clean labels without trailing loop statements.*

### Performance & Reliability
- **Resolução de Includes com Checagem Não-Lançadora e Cache ($O(1)$)**: Substituído o uso de `FS.accessSync` com try/catch por `FS.existsSync` e cache em memória, eliminando centenas de exceções e leituras de disco repetidas no reparse.
- * **Non-Throwing Include Path Resolution with $O(1)$ Cache**: Replaced exception-throwing checks with `FS.existsSync` and added in-memory cache, eliminating caught exceptions and redundant filesystem queries.*
- **Indexação de Símbolos por Mapas ($O(1)$) para Hover, Definition e Assinaturas**: Consultas do editor (hover, definição e assinaturas) agora consultam tabelas hash indexadas instantaneamente, sem varredura linear em arrays de símbolos.
- * **$O(1)$ Map Lookups for Hover, Definition, and Signatures**: Editor features now use instant lowercase hash map lookups instead of linear array scans.*
- **Deduplicação de Variáveis e Constantes em `getSymbols`**: Elimina variáveis globais e constantes duplicadas de múltiplos includes, reduzindo o consumo de memória heap do servidor em ~26%.
- * **Variable and Constant Deduplication in `getSymbols`**: Eliminates duplicate symbols across headers, cutting Language Server heap memory usage by ~26%.*
- **Memoização em `hasIncludeFiles`**: Varreduras de pastas na expansão recursiva de curingas (`**`) reutilizam resultados memorizados, reduzindo a complexidade de disco de $O(N^2)$ para $O(N)$.
- * **`hasIncludeFiles` Memoization**: Recursive folder scanning now reuses memoized results, cutting disk I/O complexity from $O(N^2)$ to $O(N)$.*
- **Cache com TTL em Autocomplete de Includes**: Sugestões de `#include <...>` são mantidas em memória com TTL durante a digitação ativa, evitando travamentos por leituras síncronas de disco.
- * **Include Completion Cache**: Autocomplete suggestions for `#include <...>` are cached during typing, preventing disk blocking.*
- **Segurança e Concorrência na Compilação (Watchdog & Cancelamento)**: Iniciar uma nova compilação cancela a anterior para proteger o arquivo `.amxx` contra corrupção, além de watchdog de 30s contra travamentos.
- * **Compiler Concurrency Safety & Watchdog Timeout**: Starting a new compilation safely aborts ongoing runs, protected by a 30-second watchdog against hung processes.*

---

## ✨ What's New (v1.5.7)
### Fixed
- **Correção na Resolução de Diretórios de Include com Subpastas**: Corrigido o erro onde arquivos `.inc` localizados em subpastas de diretórios configurados (ex: `src/Helper/DataLoader.inc` com `#include <Helper/DataLoader>`) não eram encontrados pelo compilador.
- * **Include Directory Resolution Fix for Subdirectories**: Fixed an issue where `.inc` header files located in subdirectories of configured include paths (e.g. `src/Helper/DataLoader.inc` included via `#include <Helper/DataLoader>`) were not found by the compiler.*
- **Preservação de Includes Explícitos**: Diretórios de include configurados explicitamente em `amxxpawn.compiler.includePaths` e `globalIncludePaths` são sempre mantidos para compilação.
- * **Explicit Includes Preservation**: Explicit include directories configured in `amxxpawn.compiler.includePaths` and `globalIncludePaths` are always preserved for compilation.*
- **Busca Recursiva de Includes (`hasIncludeFiles`)**: Expansões com glob (`**` e `*`) agora realizam busca recursiva de cabeçalhos `.inc`, podando com segurança apenas diretórios sem nenhum arquivo include.
- * **Recursive Include Detection (`hasIncludeFiles`)**: Glob expansions (`**` & `*`) now recursively verify directories for `.inc` headers, safely pruning only folders without any includes.*
- **Autocompletion de Includes em Subpastas**: Autocomplete de `#include <...>` agora descobre e sugere arquivos `.inc` aninhados em subpastas (ex: `Helper/DataLoader`).
- * **Subdirectory Include Autocompletion**: Autocompletion for `#include <...>` now discovers and suggests nested headers (e.g. `Helper/DataLoader`).*

---

## ✨ What's New (v1.5.6)
### Added
- **Suporte a Variáveis de Ambiente (`${env:...}`)**: Use variáveis de ambiente do sistema operacional (ex: `${env:AMXX_HOME}`, `${env:USERPROFILE}`, `${env:HLDS_DIR}`) nos caminhos de includes e do compilador.
- * **Environment Variables Support (`${env:...}`)**: Use system environment variables (e.g. `${env:AMXX_HOME}`, `${env:USERPROFILE}`, `${env:HLDS_DIR}`) in include and compiler paths.*
- **Expansão Recursiva de Includes (`**` e `*`)**: Suporte a padrões glob como `${workspaceRoot}/include/**` para buscar automaticamente em todas as subpastas por arquivos `.inc`.
- * **Recursive Include Expansion (`**` & `*`)**: Support for glob patterns like `${workspaceRoot}/include/**` to automatically discover all subfolders containing `.inc` headers.*
- **Configuração de Includes Globais (`amxxpawn.compiler.globalIncludePaths`)**: Registre includes padrão no `settings.json` global do VS Code e compartilhe entre todos os seus projetos.
- * **Global Includes Setting (`amxxpawn.compiler.globalIncludePaths`)**: Register default include directories in global VS Code settings and share across all your projects.*
- **Document Highlight**: Ao selecionar ou posicionar o cursor em qualquer identificador, todas as suas ocorrências no documento atual são automaticamente destacadas.
- * **Document Highlight**: Highlighting an identifier automatically highlights all its occurrences across the active document.*
- **Folding Ranges**: Suporte nativo a recolhimento e expansão de blocos pre-processadores (`#if/#else/#endif`), comentários em bloco (`/* */`), `enum { }` e funções `{ }`.
- * **Folding Ranges**: Native code folding for preprocessor directives (`#if/#else/#endif`), block comments (`/* */`), `enum` blocks, and function braces.*
- **Workspace Symbols (`Ctrl+T`)**: Pesquisa global rápida de símbolos (funções, stocks, constantes, macros) em todos os arquivos e includes do projeto.
- * **Workspace Symbols (`Ctrl+T`)**: Global workspace symbol search across all open files and loaded `.inc` dependencies.*
- **Compatibilidade com o Compilador `amxx-nova-pc`**: Suporte nativo ao compilador moderno `amxx-nova-pc`, com detecção aprimorada de término de compilação, suporte a flags `-E`/`-d3` e estatísticas de memória.
- * **`amxx-nova-pc` Compiler Compatibility**: Native support for modern `amxx-nova-pc` compiler, featuring updated compilation termination detection, `-E`/`-d3` flags support, and memory statistics.*
- **Status Bar de Compilação**: Indicador visual de status e tempo de compilação em tempo real na barra inferior do VS Code com atalho de clique para compilar.
- * **Compilation Status Bar**: Real-time compilation status and elapsed time indicator in the VS Code status bar.*

### Performance & Optimization
- **Cache de Diretórios de Include**: Resolução de diretórios com glob (`**`) agora é cacheada em memória e reutilizada para todos os `#include`, eliminando varreduras síncronas redundantes no disco durante a digitação.
- * **Include Directory Caching**: Glob path resolution (`**`) is now cached in memory and reused across `#include` directives, eliminating redundant synchronous disk traversals.*
- **Cache de Símbolos (`getSymbols`)**: Símbolos e árvore de dependências agora são cacheados por documento, acelerando autocomplete, hover e navegação de definições (**530x mais rápido**).
- * **Symbol Graph Caching (`getSymbols`)**: Symbols and dependency graphs are now cached per document, speeding up autocomplete, hover, and definition lookups (**530x faster**).*
- **Semantic Tokens Otimizados ($O(1)$)**: Redução drástica da sobrecarga de CPU ao digitar através de mapeamento indexado de variáveis locais e verificação de coordenadas em tempo constante (~13ms para 1.700 tokens).
- * **Optimized Semantic Tokens ($O(1)$)**: Drastically reduced typing CPU overhead via indexed local variables mapping and constant-time coordinate checks (~13ms for 1,700 tokens).*
- **Find References em Memória**: Busca de referências reutiliza diretamente o cache em memória dos includes.
- * **In-Memory Find References**: Finding references now leverages in-memory include cache directly.*
- **Otimização do Pipeline de Compilação**: Cache de diretórios de include resolvidos no cliente, poda de diretórios sem arquivos `.inc` e cache do executável `amxxpc` para acelerar o acionamento do build no editor.
- * **Compilation Pipeline Optimization**: Client include directory caching, pruning of folders without `.inc` files, and compiler executable caching.*
- **Suíte de Benchmark e Histórico de Builds (`npm run benchmark`)**: Ferramenta automatizada de medição em ms que persiste o histórico de desempenho em [`benchmark-history.json`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/benchmark-history.json) e gera relatórios em [`BENCHMARKS.md`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/BENCHMARKS.md).
- * **Benchmark Suite & Build History (`npm run benchmark`)**: Automated millisecond benchmark tool persisting history in [`benchmark-history.json`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/benchmark-history.json) and generating comparison tables in [`BENCHMARKS.md`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/BENCHMARKS.md).*

### Fixed
- **Controle de Reparse (`reparseInterval`)**: Conexão da configuração ao debounce do servidor (padrão de 300ms).
- * **Reparse Interval Control**: Connected setting to server debounce with snappy 300ms default.*
- **Segurança e Testes**: Proteção contra timing attacks no hash e suite de testes automatizada `npm test`.
- * **Security & Testing**: Timing attack protection on hashes and automated `npm test` suite.*

---

## ✨ What's New (v1.5.5)
### Fixed & Security
- **Segurança de Processos e Prevenção de Crash**: Refatorada a invocação do compilador `amxxpc` e extração de arquivos para eliminar vulnerabilidades de shell e prevenir travamentos em `compileLocal`.
- * **Process Security & Crash Prevention**: Refactored `amxxpc` execution and file extraction to eliminate shell vulnerabilities and prevent `compileLocal` crashes.*

### Performance & Optimization
- **Gerenciamento de Memória (RAM)**: Implementado limite LRU para cache de arquivos `.inc` e reaproveitamento estático de `RegExp` em utilitários de texto para reduzir a pressão de Garbage Collection no Language Server.
- * **Memory Management (RAM)**: Added LRU bounds for `.inc` file caching and static `RegExp` hoisting in string utilities to reduce Garbage Collection overhead.*

---

## ✨ What's New (v1.5.4)
### Fixed
- **Intellisense em Variáveis de Loop**: Corrigida a detecção e realce semântico de variáveis declaradas dentro de loops (como `for (new i = 0; ...)`), garantindo auto-complete e "Go to Definition" corretos no corpo das funções.
- * **Loop Variable Intellisense**: Fixed detection and semantic highlighting for variables declared inside loops (such as `for (new i = 0; ...)`), ensuring correct autocomplete and "Go to Definition" within function bodies.*

---

## ✨ What's New (v1.5.3)
### Fixed
- **Nested Signature Help inside Macros**: Corrigido o bug em que o Signature Help exibia a definição de macros `#define` de forma desnecessária ao invés de manter o foco na função externa que envelopa a expressão (comportamento similar ao clangd).
- *Fixed Signature Help "hijacking" by `#define` macro calls inside function arguments, allowing the tooltip to fall through and keep showing the outer enclosing function signature help (similar to clangd).*

---

## ✨ What's New (v1.5.1)
### Fixed
- **Includes Inside Preprocessor Blocks**: Diretivas `#include` indentadas agora são corretamente reconhecidas.
- **Find All References**: Corrigido o bug onde `Shift+F12` exibia definições em duplicidade.
- **Find All References dentro de Strings (Callbacks)**: Chamadas de funções e callbacks escritas em forma de string (ex: `set_task(4.0, "@ClearResults")`) agora são perfeitamente reconhecidas e listadas no "Find All References", respeitando o comportamento típico do Pawn. Também foi adicionado o suporte adequado para funções prefixadas com `@`.
- *Fixed parsing of indented `#include` directives, corrected "Find All References" duplicate definition results, and added proper search capability for isolated identifiers (like callbacks) inside strings and special prefixed symbols (@).*

---

## ✨ What's New (v1.5.0)
### Added
- **Linux Support**: Adicionado suporte para sistemas Linux.
- *Added support for Linux systems.*
- **Official Compiler Download URL**: Alterada a URL de download automático do compilador para a URL oficial de releases do AmxModX no GitHub.
- *Switch to official AmxModX github release URL for auto compiler download.*

---

## ✨ What's New (v1.4.0)
### Added
- **Local Variable Hover & Definition**: Agora o "Go to Definition" (Ctrl+Click) e o Hover funcionam para variáveis locais e parâmetros dentro do corpo das funções.
- *Support for "Go to Definition" and Hover tooltips for local variables and parameters inside function bodies.*

### Fixed
- **Block Comment Parsing**: Corrigido um bug crítico onde chaves `{}` dentro de comentários em bloco `/* */` quebravam o rastreamento de escopo do parser.
- **Robust Comment Stripping**: O parser agora remove corretamente comentários em bloco de linha única e lida melhor com caracteres escapados.
- **Go to Definition URI Parity**: Corrigido o bug onde o "Go to Definition" poderia falhar em arquivos diferentes na mesma linha.
- **Highlighting Priority (new const)**: Resolvido o conflito de classificação de variáveis `new const` no realce semântico.
- *Fixed block comment brace tracking, improved comment stripping, and resolved symbol resolution line-collisions.*

---

## ✨ What's New (v1.3.2)
### Fixed
- **Single-character Identifiers**: O parser agora identifica corretamente funções e variáveis com apenas uma letra (ex: `new n;`, `public p(){}`).
- **Compound Variable Modifiers**: Corrigido o erro onde variáveis com múltiplos modificadores (ex: `new const TEST_ARR`) não eram corretamente reconhecidas.
- *Fixed the parser to correctly identify single-character names and variables with compound modifiers like `new const`.*

---


## ✨ What's New (v1.3.1)
### Fixed
- **Multi-line Variable Parsing**: Corrigido o parser para identificar corretamente variáveis declaradas em múltiplas linhas (ex: `new a, \n b, \n c;`) ou quando os modificadores estão em uma linha e os identificadores em outra (ex: `public stock const \n PluginName[]`).
- **String-aware Parsing (URL Fix)**: O parser agora ignora `//` dentro de aspas, evitando que URLs (como `https://...`) quebrem o reconhecimento da declaração ou causem realces semânticos incorretos (ex: destacar `https` como um tipo).
- **Semicolon Support**: Melhorado o reconhecimento de variáveis que terminam com `;` em declarações multi-linha.
- *Fixed the parser to correctly identify variables declared across multiple lines, strings with URLs, and semicolon endings.*

---

## ✨ What's New (v1.3.0)
### Added
- **Dynamic Include Autocomplete**: Scans configured directories for `#include` suggestions.
- **Semantic Usage Highlighting**: Colors variables and macros throughout function bodies.
- **Tag Type Highlighting**: Realce de cor para tags como `Float:`, `bool:`, `Trie:`, etc., em qualquer lugar do código.
### Fixed
- **Real-time Semantic Refresh**: Cores atualizam instantaneamente enquanto você digita.
- **Macro Coloring**: `#define` macros agora têm cores distintas de variáveis.

---

## ✨ What's New (v1.2.9)
### Added
- **Local Variable Autocomplete**: Variáveis locais e parâmetros agora aparecem no autocomplete dentro do escopo da função.
- *Local variables and parameters now appear in autocomplete within function scope.*
- **Preprocessor Directive Autocomplete**: Suporte para completar diretivas ao digitar `#`.
- *Added support for completing directives when typing `#`.*
### Fixed
- **Semantic Coloring**: Parâmetros de funções e variáveis locais agora recebem realce de cores corretamente via Semantic Tokens.
- *Function parameters and local variables now receive correct color highlighting via Semantic Tokens.*

---

## ✨ What's New (v1.2.8)
### Fixed
- **Parser Multi-line Arguments**: Funções com argumentos em múltiplas linhas agora são corretamente identificadas, restaurando "Go to Definition" e syntax highlighting semântico.
- * **Parser Multi-line Arguments**: Functions with arguments across multiple lines are now correctly identified, restoring "Go to Definition" and semantic syntax highlighting.*
- **TypeScript moduleResolution**: Corrigido `moduleResolution` no `tsconfig.json` de `"node"` para `"bundler"`, eliminando aviso de depreciação do TypeScript.
- * **TypeScript moduleResolution**: Fixed `moduleResolution` in `tsconfig.json` from `"node"` to `"bundler"`, eliminating TypeScript deprecation warning.*

---

## ✨ What's New (v1.2.7)
### Added
- **Configuração de Erros Inline**: Adicionada a opção `amxxpawn.compiler.inlineErrors` para ativar mensagens de erro nativas inline.
- * **Inline Errors Configuration**: Added the `amxxpawn.compiler.inlineErrors` setting to enable native inline error messages.*

---

## ✨ What's New (v1.2.6)
### Added
- **AMXXPawn: Create New Plugin (Scaffold)**: Adicionado um gerador de plugins, acessível pela Command Palette.
- * **AMXXPawn: Create New Plugin (Scaffold)**: Added a plugin generator, accessible via Command Palette.*
- **Templates Nativos**: O Scaffold oferece templates (Basic, Menu, Cvar/Command, Event Observer) com inclusão opcional do `#include <reapi>`.
- * **Native Templates**: The Scaffold offers templates (Basic, Menu, Cvar/Command, Event Observer) with optional `#include <reapi>`.*
- **Workflow Automático**: O scaffold fará o download da compilação se a pasta do compilador não for encontrada e gera o arquivo sem salvar para testes imediatos.
- * **Automatic Workflow**: The scaffold will download the compiler if the folder is not found and generates an unsaved file for immediate usage.*

---

## ✨ What's New (v1.2.5)
### Added
- **Auto-Download do Compilador**: Quando nenhum compilador está configurado, a extensão baixa automaticamente o `compiler.zip` do repositório GitHub — zero configuração.
- * **Auto-Download Compiler**: When no compiler is configured, the extension automatically downloads `compiler.zip` from the GitHub repository — zero configuration.*
- **Find All References**: `Shift+F12` em qualquer símbolo exibe todas as ocorrências no documento atual e nos includes carregados.
- * **Find All References**: `Shift+F12` on any symbol shows all occurrences in the current document and loaded includes.*
- **Rename Symbol**: `F2` em qualquer símbolo renomeia todas as ocorrências no documento atual. Keywords reservadas do Pawn são protegidas.
- * **Rename Symbol**: `F2` on any symbol renames all occurrences in the current document. Reserved Pawn keywords are protected.*
- **Inline Error Display**: Erros de compilação agora são exibidos diretamente na linha do código como texto inline, além do sublinhado vermelho.
- * **Inline Error Display**: Compilation errors are now displayed directly on the code line as inline text, alongside the traditional red underline.*
- **Botão de Compilação no Editor**: Ícone `▶️` nativo na barra de título do editor para compilar com um clique.
- * **Editor Compile Button**: Native `▶️` icon in the editor title bar to compile with a single click.*

---

## ✨ What's New (v1.2.4)
### Added
- **Identidade Visual**: Atualização do Logo e branding da extensão.
- * **Visual Identity**: Extension logo and branding update.*
- **Performance de Carregamento**: Integrado o poderoso compilador `esbuild` no core da extensão. Reduzimos a quantidade de fragmentos carregados de 276 para apenas 14 arquivos finais otimizados (`dist/`). O tempo de ativação do seu Language Server e inicialização do VSCode agora é quase instantâneo, batendo recordes de velocidade.
- * **Loading Performance**: Integrated the powerful `esbuild` bundler into the extension's core. We reduced the amount of loaded fragments from 276 strictly to 14 optimized final files (`dist/`). Start up and Language Server activation time is now nearly instantaneous, hitting record speeds.*

---

## ✨ What's New (v1.2.2)
### Fixed
- Realce semântico para `#include`: diretiva e nome do arquivo agora têm cores distintas.
- *`#include` highlighting: directive and filename now have distinct colors.*
- Enums com `{` na mesma linha não quebram mais o realce do código abaixo.
- *Enums with `{` on the same line no longer break highlighting of code below.*
- Membros de enum com tags (`bool:Member`, `Float:Value`) agora são reconhecidos corretamente.
- *Tagged enum members (`bool:Member`, `Float:Value`) are now properly recognized.*
- Múltiplas variáveis na mesma linha (`new a, b, c`) agora recebem realce individualmente.
- *Multiple variables on the same line (`new a, b, c`) are now highlighted individually.*

---

## ✨ What's New (v1.2.1)
### Added
- Suporte a **Inglês** e **Português (PT-BR)**. Mensagens, configurações e saída do compilador seguem o idioma do VS Code.
- *Added **English** and **Portuguese (PT-BR)** support. Messages, settings, and compiler output follow the VS Code language.*
- **Semantic Tokens**: funções, macros, variáveis, constantes e enums são destacados com cores distintas no editor.
- *Functions, macros, variables, constants, and enums are now highlighted with distinct colors in the editor.*

---

## ✨ What's New (v1.2.0)
### Added
- Adicionado suporte a `enum`: valores de enums agora aparecem no Autocomplete e no `Ctrl+Click` (Ir para Definição).
- *Added `enum` support: enum values now appear in Autocomplete and `Ctrl+Click` (Go to Definition).*
- Adicionados 36 snippets prontos para uso, como `plugin`, `forplayers`, `menu_create`, `sql_threadquery`, entre outros.
- *Added 36 ready-to-use snippets such as `plugin`, `forplayers`, `menu_create`, `sql_threadquery`, and more.*
### Fixed
- Melhorias significativas de performance: cache de includes, debounce de 300ms no re-parse, e monitoramento apenas de arquivos `.sma` e `.inc`.
- *Significant performance improvements: include caching, 300ms re-parse debounce, and monitoring only `.sma` and `.inc` files.*
- Corrigido bug onde strings contendo `{` ou `}` quebravam o parser (ex: `"{gold}Olá"`).
- *Fixed a bug where strings containing `{` or `}` broke the parser (e.g., `"{gold}Hello"`).*
- Corrigido vazamento de memória com arquivos `.inc` que não eram mais utilizados.
- *Fixed memory leak with `.inc` files that were no longer in use.*

---

## ✨ What's New (v1.1.9)
### Fixed
- Corrigido o Autocomplete que exibia sugestões irrelevantes (busca "fuzzy") ao digitar parâmetros de funções. A lógica foi alterada para uma busca exata ("começa com"), resultando em sugestões mais limpas e precisas.
- *Fixed Autocomplete displaying irrelevant suggestions (fuzzy search) when typing function parameters. The logic was changed to a strict "starts with" search, resulting in cleaner and more accurate suggestions.*

---

## ✨ What's New (v1.1.8)

### Fixed
- Corrigido um bug crítico onde o `Ctrl+Click` (`Ir para Definição`) não funcionava em funções que utilizavam uma tag (ex: `bool:IsVip(id)`).
- *Fixed a critical bug where `Ctrl+Click` (Go to Definition) did not work on functions using a tag (e.g., `bool:IsVip(id)`).*
### Added
- A funcionalidade de *hover* agora exibe a documentação completa da função (comentários `/** ... */`) em vez de apenas a sua assinatura.
- *Hover feature now displays the full function documentation (`/** ... */` comments) instead of just its signature.*

---

## ✨ What's New (v1.1.7)

- **Visual Bug Fix:** The extension will no longer incorrectly underline `#include` directives that contain spaces (e.g., `#include < fun >`).

---

## ✨ Key Features (Extended Version)

Unlike the original extension, this **Extended** version provides tailored optimizations focused on local custom workflows, alongside a complete **Language Server** toolset:

- **🟢 Advanced IntelliSense:** Crisp autocomplete for functions, constants, and variables.
- **🎯 Smart Code Navigation:** Press `Ctrl+Click` to instantly jump to the definition of:
  - Functions (including `public`, `stock`, `native`, and those with an `@` prefix).
  - Constants defined with `#define`.
  - Global variables.
  - **Functions in Tasks:** Navigate directly to the function when its name is passed as a string (e.g., `set_task_ex(..., "my_function", ...)`).
- **🔍 Find All References:** `Shift+F12` on any symbol to find all its occurrences across the current document and loaded includes.
- **✏️ Rename Symbol:** `F2` to rename any variable, function, or constant across the entire document — with keyword protection.
- **🔦 Document Highlight:** Automatically highlight all occurrences of the variable, function, or constant under the cursor.
- **🗂️ Folding Ranges:** Native code folding support for preprocessor directives (`#if/#else/#endif`), block comments (`/* */`), `enum { }`, and function bodies (`{ }`).
- **🌐 Workspace Symbols (`Ctrl+T`):** Search and jump across all functions, stocks, constants, and macros in the workspace and loaded include dependencies.
- **💡 Hover Information:** Hover over a function or variable to seamlessly read its full definition and documentation without leaving your current context.
- **⚡ Real-time Diagnostics:** The extension boldly warns you if an `#include` cannot be found or resolving fails, helping you fix errors long before compiling.
- **🔴 Inline Error Display:** Compilation errors appear directly on the code line as inline text, next to the red underline.
- **📊 Compilation Status Bar:** Real-time visual indicator in the VS Code status bar showing compilation result and elapsed time (`$(check) AMXX: OK (0.04s)`) with one-click compile action.
- **📥 Auto-Download Compiler:** No compiler configured? The extension automatically downloads and sets up the AMXX compiler from GitHub.
- **🏗️ Plugin Scaffold:** Create fully equipped plugins instantly (Menus, Cvars, Event Observers) using the `AMXXPawn: Create New Plugin (Scaffold)` command.
- **🛠️ Integrated & Custom Compilation:** Compile your plugins instantly from VS Code using unified tasks setup or custom local environment pathways.

## 🚀 Installation

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the **Extensions** tab (`Ctrl+Shift+X`).
3. Search for `AMXXPawn Language Service`.
4. Click **Install**.
5. Reload VS Code and enjoy!

You can also install it directly from the [Marketplace page](https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge).

## ⚙️ Configuration (Optional Customization)

By default, the extension **automatically downloads and sets up the AMXX compiler for you (Zero Configuration!)**. However, if you want to use a specific, custom compiler version, custom include directories, or environment variables, you can configure them easily.

1. Open VS Code Settings (`Ctrl + ,`).
2. Click the "Open settings.json" icon in the upper-right corner.
3. Add the following properties to your `settings.json`:

```json
{
    // Path to the amxxpc compiler executable.
    // (Leave empty or undefined to use the auto-downloaded compiler)
    "amxxpawn.compiler.executablePath": "C:\\path\\to\\your\\compiler\\amxxpc.exe",

    // Global list of include folders shared across all your projects (User Settings).
    // Supports environment variables (${env:VAR}) and recursive globs (/**).
    "amxxpawn.compiler.globalIncludePaths": [
        "${env:AMXX_HOME}\\scripting\\include\\**"
    ],

    // Project/workspace-specific list of folders where the extension looks for .inc files.
    // Supports ${workspaceRoot}, environment variables (${env:VAR}), and globs (/**).
    "amxxpawn.compiler.includePaths": [
        "${workspaceRoot}\\include\\**"
    ],

    // Enables or disables inline text errors in the editor (false by default).
    // Keep it false if you use extensions like Error Lens to avoid duplicate messages.
    "amxxpawn.compiler.inlineErrors": false,

    // Debounce interval in milliseconds to reprocess symbols while typing (default: 300ms).
    "amxxpawn.language.reparseInterval": 300,

    // --- RECOMMENDED SETTING ---
    // For a cleaner and smarter autocomplete experience,
    // disable generic suggestions based on words in the file.
    "editor.wordBasedSuggestions": "off"
}
```

**Variables & Globbing Supported in Paths:**
- `${workspaceRoot}` — Workspace root folder.
- `${fileDirname}` — Directory of the current open file.
- `${env:VAR_NAME}` — Any system environment variable (e.g. `${env:HLDS_DIR}`, `${env:USERPROFILE}`).
- `**` / `*` — Recursive globbing. Using `include/**` automatically includes all nested folders.

**Practical Examples:**

```json
{
    // Example 1: Using environment variables and recursive includes
    "amxxpawn.compiler.executablePath": "${env:HLDS_PATH}/cstrike/addons/amxmodx/scripting/amxxpc.exe",
    "amxxpawn.compiler.globalIncludePaths": [
        "${env:HLDS_PATH}/cstrike/addons/amxmodx/scripting/include/**"
    ],
    "amxxpawn.compiler.includePaths": [
        "${workspaceRoot}/scripting/include/**"
    ]
}
```

## ⌨️ Available Commands

Open the Command Palette (`Ctrl+Shift+P`) and type `AMXXPawn` to see the available commands:

- **AMXXPawn: Compile Plugin** — Compiles the currently open `.sma` file using the `executablePath` defined in your settings.
- **AMXXPawn: Compile Plugin Local** — Searches for and uses an `amxxpc.exe` located in the same folder as the `.sma` file you are editing.

### Keyboard Shortcuts

| Shortcut | Action | Description |
|----------|--------|-------------|
| `Ctrl+Click` | **Go to Definition** | Jump to the definition of the symbol under the cursor |
| `Shift+F12` | **Find All References** | Find all occurrences of the symbol in the current document and includes |
| `F2` | **Rename Symbol** | Rename all occurrences of a variable, function, or constant in the document |
| `▶️ button` | **Compile Plugin** | Click the play button in the editor title bar to compile |

## 🛠️ For Developers and Contributors

This project is a modernization of a legacy codebase, now using TypeScript and the latest `vscode-languageclient` APIs. Contributions are very welcome!

**To compile and test locally:**

1. Clone the repository:  
   `git clone https://github.com/NiceFeatures/pawnforge-vscode.git`
2. Install dependencies:  
   `npm install`
3. Compile the project (bundle with esbuild):  
   `npm run esbuild`
4. Open the project in VS Code and press `F5` to start a debugging session.

## 🙏 Acknowledgements

This project is a continuation and modernization of the incredible work originally done by **KliPPy**. All credit for the solid foundation and the original idea goes to him.

## 📄 License

This project is licensed under the **GPL-3.0**. See the `LICENSE` file for more details.
