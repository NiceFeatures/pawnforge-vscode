---
layout: default
---

<p align="center">
  <a href="/amxxpawn-language/">Página Inicial</a> | 
  <a href="/amxxpawn-language/CHANGELOG.html">Histórico de Mudanças</a>
</p>

## [Version 1.6.1] - 2026-12-20
### Added
- **Conversão Automática de `//` para Comentário de Bloco (`/* ... */`) em Chamadas Multi-Linha**: Ao comentar a primeira linha de uma chamada de função multi-linha (como `log_to_file(\n ... \n);`) digitando `//` manualmente ou usando o atalho de comentar linha (`Ctrl+/` / `Ctrl+;`), a extensão envolve automaticamente toda a chamada com `/* ... */` até o parêntese `)` (e `;` opcional) de fechamento, evitando quebras de compilação causadas por linhas de argumentos órfãs.
- * **Automatic `//` to Block Comment (`/* ... */`) Conversion on Multi-Line Function Calls**: Commenting the first line of a multi-line function call (such as `log_to_file(\n ... \n);`) either by typing `//` manually or via the Toggle Line Comment shortcut (`Ctrl+/` / `Ctrl+;`) now automatically wraps the entire call in `/* ... */` up to its closing `)` (and optional `;`), preventing compilation errors caused by orphaned argument lines.*
- **Remoção Automática do Fechamento `*/` ao Descomentar a Primeira Linha**: Ao descomentar o início da chamada multi-linha — seja usando novamente o atalho `Ctrl+/` (que reverte `// /*` automaticamente) ou removendo `/*` manualmente (por seleção ou caractere por caractere com `Backspace`/`Delete`) — o delimitador ` */` correspondente da linha final é removido de forma simétrica, restaurando a chamada original intacta.
- * **Automatic Closing `*/` Removal when Uncommenting the First Line**: Uncommenting the start of a multi-line call — either via `Ctrl+/` (automatically reverting `// /*`) or by manually removing `/*` (via selection delete or character-by-character `Backspace`/`Delete`) — symmetrically removes the matching ` */` on the closing line, restoring the original call cleanly.*

### Performance & Reliability
- **Proteções Semânticas para Chamadas Multi-Linha e Casos de Borda**: O analisador (`multiline-comment`) respeita strings com escapes Pawn (`^"`) e C (`\"`), chamadas aninhadas nos argumentos, comentários `//` ou segunda instrução após `);` na linha final, além de ignorar com segurança `Undo`/`Redo`, chamadas de linha única, parênteses não fechados, blocos `/* ... */` internos ou externos, estruturas de controle (`if`/`for`/`while`/`switch`), declarações de função (`public`/`stock`/`native`/`forward` ou seguidas de `{`) e expressões continuadas sem `;`.
- * **Semantic Safeguards for Multi-Line Calls & Edge Cases**: The analyzer (`multiline-comment`) respects Pawn (`^"`) and C (`\"`) escaped strings, nested argument calls, trailing `//` comments or chained statements after `);`, while safely ignoring `Undo`/`Redo`, single-line calls, unclosed parentheses, inner or enclosing `/* ... */` blocks, control flow statements (`if`/`for`/`while`/`switch`), function declarations (`public`/`stock`/`native`/`forward` or brace-followed headers), and non-terminated expressions.*

## [Version 1.5.9] - 2026-09-23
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

## [Version 1.5.8] - 2026-09-13
### Fixed
- **Detecção e Diagnósticos de Erros Fatais do Compilador (`fatal error`)**: Corrigido o regex de captura de saída do `amxxpc` para registrar erros fatais (como includes inexistentes ou erros de alocação de memória) na aba de Problemas e com marcadores inline no editor.
- * **Compiler Fatal Error Diagnostics (`fatal error`)**: Fixed output parsing regex to capture fatal errors (such as missing header files or memory limit errors) and populate the VS Code Problems panel and inline error decorations.*
- **Invalidação Reativa do Cache de Símbolos (`cachedSymbols`)**: Corrigida a retenção de símbolos desatualizados em arquivos que dependem de includes modificados durante a sessão do editor, garantindo IntelliSense sempre sincronizado.
- * **Reactive Symbol Cache Invalidation (`cachedSymbols`)**: Fixed stale symbol retention in files depending on headers modified in the editor session, ensuring always up-to-date IntelliSense.*
- **Prevenção de Falhas no Gerenciador de Dependências**: `FileDependencyManager.removeReference()` agora opera de forma segura e tolerante a falhas caso uma dependência já tenha sido removida, além de impedir registros duplicados de dependências.
- * **Dependency Manager Fault Tolerance**: `FileDependencyManager.removeReference()` now operates safely without throwing uncaught exceptions when dependencies are untracked, and duplicate dependency references are deduplicated.*
- **Otimização de Eventos no Extension Host**: O evento `onDidChangeTextDocument` agora filtra estritamente documentos com `languageId === 'amxxpawn'`, evitando processamento desnecessário ao editar outros arquivos no VS Code.
- * **Extension Host Event Filtering**: `onDidChangeTextDocument` now strictly checks for `amxxpawn` language documents, eliminating unnecessary event loop overhead when editing non-Pawn files.*
- **Permissão de Execução do Compilador no Linux (`chmod +x`)**: A extração automática do `amxxpc` no Linux agora atribui permissões de execução (0o755) ao binário recém-descompactado.
- * **Linux Compiler Execution Permissions (`chmod +x`)**: Automatic compiler download on Linux now grants executable permissions (0o755) to the extracted `amxxpc` binary.*
- **Prevenção de ReDoS no Parser**: Substituídas as expressões regulares com quantificadores aninhados por padrões lineares seguros ao mascarar strings, eliminando riscos de congelamento da extensão.
- * **ReDoS Vulnerability Fix**: Replaced nested-quantifier regular expressions with linear patterns when stripping strings, preventing event loop blocking.*
- **Suporte às Variáveis `${workspaceFolder}` e `${workspaceFolderBasename}`**: Agora é possível utilizar a sintaxe oficial padrão do VS Code para caminhos de includes e executáveis.
- * **Support for `${workspaceFolder}` and `${workspaceFolderBasename}`**: Added support for standard official VS Code path substitution variables.*
- **Correção de Rótulos de Variáveis em Loops `for`**: Declarações como `for (new i = 0; ...)` agora isolam corretamente a variável local sem incluir o restante do cabeçalho da repetição.
- * **Clean Local Variable Labels in `for` Loops**: Declarations like `for (new i = 0; ...)` now cleanly isolate the variable label without embedding the rest of the loop statement.*

### Performance & Reliability
- **Resolução de Includes com Checagem Não-Lançadora e Cache ($O(1)$)**: Substituído o uso de `FS.accessSync` com try/catch por `FS.existsSync` associado a um cache de caminhos resolvidos (`resolvedIncludePathCache`), eliminando centenas de exceções e chamadas I/O repetidas no reparse de includes.
- * **Non-Throwing Include Path Resolution with $O(1)$ Cache**: Replaced exception-throwing `FS.accessSync` with `FS.existsSync` and added `resolvedIncludePathCache`, eliminating hundreds of caught exceptions and redundant filesystem queries during header parsing.*
- **Indexação de Símbolos por Mapas ($O(1)$) para Hover, Definition e Assinaturas**: As estruturas de símbolos (`getSymbols`) agora mantêm tabelas hash indexadas em minúsculo (`callablesMap`, `valuesMap`, `constantsMap`), substituindo buscas lineares $O(N)$ em arrays com milhares de entradas por lookups instantâneos $O(1)$.
- * **$O(1)$ Map Lookups for Hover, Definition, and Signatures**: Symbol aggregation (`getSymbols`) now builds lowercase lookup maps (`callablesMap`, `valuesMap`, `constantsMap`), replacing $O(N)$ linear scans with instant $O(1)$ lookups for editor queries.*
- **Deduplicação de Variáveis e Constantes em `getSymbols`**: Previne o acúmulo e duplicação de variáveis e constantes compartilhadas entre múltiplos includes, reduzindo o consumo de memória heap do servidor em ~26%.
- * **Variable and Constant Deduplication in `getSymbols`**: Prevents duplicate global variables and constants across shared headers, reducing Language Server heap memory consumption by ~26%.*
- **Memoização em `hasIncludeFiles`**: Varreduras de pastas na expansão de curingas (`**`) reutilizam resultados memorizados por pasta, evitando varreduras repetidas em subárvores idênticas ($O(N^2) \to O(N)$).
- * **`hasIncludeFiles` Memoization**: Directory tree checks during glob wildcard expansion (`**`) now reuse memoized results, eliminating redundant deep filesystem scans ($O(N^2) \to O(N)$).*
- **Cache com TTL em Autocomplete de Includes**: Sugestões de arquivos ao digitar `#include <...>` são mantidas em cache durante a digitação ativa, prevenindo leituras síncronas bloqueantes de disco a cada caractere.
- * **Include Completion Cache**: Autocomplete suggestions while typing `#include <...>` are cached in-memory with a TTL, avoiding synchronous filesystem reads on every keystroke.*
- **Segurança e Concorrência na Compilação (Watchdog & Cancelamento)**: Compilações consecutivas agora abortam o processo anterior em andamento para evitar corridas e corrupção de binários `.amxx`, com um temporizador de segurança de 30 segundos contra travamentos do compilador.
- * **Compiler Concurrency Safety & Watchdog Timeout**: Successive compilations now abort any ongoing compiler process to prevent binary output corruption, paired with a 30-second watchdog timer to terminate hung compiler instances.*

## [Version 1.5.7] - 2026-08-30
### Fixed
- **Correção na Resolução de Diretórios de Include com Subpastas**: Corrigido um bug introduzido na v1.5.6 em que a compilação falhava quando arquivos `.inc` estavam em subpastas de diretórios configurados (como `src/Helper/DataLoader.inc` referenciado por `#include <Helper/DataLoader>`).
- * **Include Directory Resolution Fix for Subdirectories**: Fixed an issue introduced in v1.5.6 where compilation failed when header `.inc` files were located in subdirectories of configured include paths (such as `src/Helper/DataLoader.inc` referenced by `#include <Helper/DataLoader>`).*
- **Preservação de Caminhos de Include Explícitos**: Caminhos configurados explicitamente em `amxxpawn.compiler.includePaths` e `globalIncludePaths` agora são preservados integralmente para o compilador sem falsos positivos de filtragem.
- * **Explicit Include Paths Preservation**: Explicitly configured paths in `amxxpawn.compiler.includePaths` and `globalIncludePaths` are now unconditionally preserved for `amxxpc` without false-positive pruning.*
- **Detecção Recursiva de Includes (`hasIncludeFiles`)**: A expansão de glob/wildcards (`**` e `*`) agora realiza busca recursiva de arquivos `.inc` na árvore de diretórios, mantendo pastas-mãe necessárias e podando com segurança diretórios sem arquivos `.inc` (ignorando `.git`, `node_modules` e pastas ocultas).
- * **Recursive Include Detection (`hasIncludeFiles`)**: Wildcard/glob expansion (`**` & `*`) now recursively checks directory trees for `.inc` files, retaining required include roots while cleanly pruning directories without any headers (safely skipping `.git`, `node_modules`, and hidden folders).*
- **Autocompletion de Includes em Subpastas**: O Language Server agora descobre arquivos `.inc` em subdiretórios recursivamente e os sugere na lista de autocompletion de diretivas `#include <...>` (ex: `Helper/DataLoader`).
- * **Subdirectory Include Autocompletion**: The Language Server now recursively scans subdirectories to suggest nested include headers in `#include <...>` autocompletion (e.g. `Helper/DataLoader`).*

## [Version 1.5.6] - 2026-08-20
### Added
- **Suporte a Variáveis de Ambiente em Caminhos (`${env:...}`)**: Agora é possível utilizar variáveis de ambiente do sistema (como `${env:AMXX_HOME}`, `${env:USERPROFILE}`, `${env:HLDS_DIR}`) em todos os caminhos configurados (`includePaths`, `globalIncludePaths`, `executablePath`, `outputPath`).
- * **Environment Variables Support in Paths (`${env:...}`)**: Added support for system environment variables (such as `${env:AMXX_HOME}`, `${env:USERPROFILE}`, `${env:HLDS_DIR}`) across all configured path settings (`includePaths`, `globalIncludePaths`, `executablePath`, `outputPath`).*
- **Expansão de Diretórios com Glob e Recursão (`**` e `*`)**: O compilador e o Language Server agora suportam padrões glob (ex: `${workspaceRoot}/include/**`), descobrindo automaticamente todas as subpastas que contêm arquivos `.inc` para autocompletion e compilação.
- * **Glob and Recursive Directory Expansion (`**` & `*`)**: The compiler and Language Server now support glob patterns (e.g. `${workspaceRoot}/include/**`), automatically resolving all subdirectories containing `.inc` files for autocompletion and compilation.*
- **Configuração de Includes Globais (`amxxpawn.compiler.globalIncludePaths`)**: Nova configuração para registrar diretórios de include compartilhados globalmente no VS Code, unificando com os includes específicos do projeto.
- * **Global Include Paths Setting (`amxxpawn.compiler.globalIncludePaths`)**: New setting to register shared include directories globally in VS Code settings, unified with project-specific includes.*
- **Document Highlight**: Ao selecionar ou posicionar o cursor em qualquer identificador, todas as suas ocorrências no documento atual são automaticamente destacadas no editor.
- * **Document Highlight**: Highlighting an identifier automatically highlights all its occurrences across the active document.*
- **Folding Ranges**: Suporte nativo a recolhimento e expansão de blocos pre-processadores (`#if/#else/#endif`), comentários em bloco (`/* */`), `enum { }` e funções `{ }`.
- * **Folding Ranges**: Native code folding for preprocessor directives (`#if/#else/#endif`), block comments (`/* */`), `enum` blocks, and function braces.*
- **Workspace Symbols (`Ctrl+T`)**: Pesquisa global rápida de símbolos (funções, stocks, constantes, macros) em todos os arquivos e includes do projeto.
- * **Workspace Symbols (`Ctrl+T`)**: Global workspace symbol search across all open files and loaded `.inc` dependencies.*
- **Compatibilidade com o Compilador `amxx-nova-pc`**: Suporte completo ao novo compilador moderno Pawn AMXX (`amxx-nova-pc` da equipe hlds.run), com detecção aprimorada de sucesso, suporte correto a flags como `-E` e `-d3`, estatísticas detalhadas de binário e sem dependência do padrão legado de saída `Done.`.
- * **`amxx-nova-pc` Modern Compiler Compatibility**: Full compatibility with next-gen AMXX Pawn compilers (such as `amxx-nova-pc` by the hlds.run team), featuring enhanced success detection, robust support for flags like `-E` and `-d3`, detailed binary statistics, and removal of legacy `Done.` stdout dependency.*
- **Status Bar de Compilação**: Indicador visual de status e tempo de compilação em tempo real na barra inferior do VS Code com atalho de clique para compilar.
- * **Compilation Status Bar**: Real-time compilation status and elapsed time indicator in the VS Code status bar.*

### Performance & Optimization
- **Cache de Diretórios de Include**: Resolução de diretórios com glob (`**`) agora é cacheada em memória e reutilizada para todos os `#include`, eliminando varreduras síncronas redundantes no disco durante a digitação.
- * **Include Directory Caching**: Glob path resolution (`**`) is now cached in memory and reused across `#include` directives, eliminating redundant synchronous disk traversals.*
- **Cache de Símbolos (`getSymbols`)**: Símbolos e árvore de dependências agora são cacheados por documento, evitando recriação repetitiva de estruturas de dados em requisições de autocomplete, hover e definições (ganho de **530x mais rápido** nos benchmarks).
- * **Symbol Graph Caching (`getSymbols`)**: Symbols and dependency graphs are now cached per document, preventing redundant traversals on autocomplete, hover, and definition requests (**530x faster** in benchmarks).*
- **Otimização de Semantic Tokens ($O(1)$)**: Reduzida a complexidade da busca de variáveis locais e verificação de coordenadas de tokens para $O(1)$ com mapas indexados por linha e conjuntos de coordenadas (~13ms para 1.700 tokens).
- * **Semantic Tokens Optimization ($O(1)$)**: Reduced lookup complexity for local variables and coordinate deduplication to $O(1)$ using per-line maps and coordinate sets (~13ms for 1,700 tokens).*
- **Leitura em Memória no `Find References`**: O comando "Find All References" agora reutiliza o cache de arquivos include em memória em vez de reler arquivos do disco.
- * **In-Memory Find References**: "Find All References" now reuses the in-memory include content cache instead of rereading `.inc` files from disk.*
- **Cálculo de Posição sem Alocação de Strings**: `positionToIndex` otimizado para escanear quebras de linha com `indexOf`, eliminando alocações de `split('\n')` (**6.7x mais rápido**).
- * **Allocation-Free Position Calculation**: `positionToIndex` now scans newlines with `indexOf` avoiding heavy `split('\n')` allocations (**6.7x faster**).*
- **Otimização do Pipeline de Compilação do Editor**:
  - Implementado cache no cliente para resolução de diretórios de includes (`getResolvedIncludeDirsClient`), evitando varreduras de disco síncronas antes de invocar o `amxxpc`.
  - Filtragem de diretórios vazios: agora apenas pastas que realmente contêm arquivos `.inc` são passadas via flag `-i` para o `amxxpc`, reduzindo os lookups internos do compilador.
  - Cache em memória do executável do compilador `findAmxxpc` com invalidação reativa em mudanças de configuração.
- * **Editor Compilation Pipeline Optimization**:
  - Implemented client-side include directory resolution cache (`getResolvedIncludeDirsClient`), removing synchronous disk traversals before calling `amxxpc`.
  - Empty directory pruning: only folders actually containing `.inc` headers are passed as `-i` flags to `amxxpc`, speeding up compiler disk lookups.
  - In-memory caching of compiler executable lookup with reactive configuration invalidation.*
- **Suíte de Benchmark e Histórico de Builds (`npm run benchmark`)**: Nova ferramenta de benchmark automatizada que mede o tempo de execução em milissegundos, persiste o histórico de builds em [`benchmark-history.json`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/benchmark-history.json) e gera relatórios comparativos em [`BENCHMARKS.md`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/BENCHMARKS.md).
- * **Integrated Benchmark Suite & Build History (`npm run benchmark`)**: Automated benchmark tool measuring millisecond timings, persisting build history in [`benchmark-history.json`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/benchmark-history.json) and auto-generating comparison reports in [`BENCHMARKS.md`](file:///c:/Users/iceeedR/Desktop/amxxpawn-language/BENCHMARKS.md).*

### Fixed
- **Configuração `amxxpawn.language.reparseInterval`**: Conectada a configuração ao temporizador de debounce do Language Server (com valor padrão de 300ms para máxima fluidez).
- * **`amxxpawn.language.reparseInterval` Setting**: Connected the setting to the Language Server debounce timer (with a snappy 300ms default).*
- **Proteção contra Timing Attacks**: `verifyFileIntegrity` agora utiliza `crypto.timingSafeEqual` para comparação constante de hash.
- * **Timing Attack Protection**: `verifyFileIntegrity` now uses `crypto.timingSafeEqual` for constant-time hash comparison.*
- **Correção de Escape Regex no `findIdentifierOccurrences`**: Corrigido escape de metacaracteres.
- * **Regex Escape Fix in `findIdentifierOccurrences`**: Corrected double-escaped regex metacharacter handling.*
- **Pipeline de Testes Automatizados**: Adicionado comando `npm test` e integrado aos workflows de CI/CD do GitHub Actions.
- * **Automated Test Pipeline**: Added `npm test` script and integrated into GitHub Actions CI/CD workflows.*

## [Version 1.5.5] - 2026-07-22
### Fixed
- **Prevenção de Crash em `compileLocal`**: Tratado erro na leitura de diretórios em `compileLocal` para evitar Unhandled Exceptions no Extension Host.
- * **`compileLocal` Crash Prevention**: Fixed unhandled exception when reading directory during local compilation, preventing Extension Host crashes.*
- **Tratamento de Exceção Assíncrona no LSP**: Adicionada captura de rejeição de Promise no temporizador de debounce de reparse do servidor.
- * **Async Exception Handling in LSP**: Added proper promise rejection catch block to reparse debounce timers in Language Server.*

### Security
- **Invocação Segura do Compilador e Extração**: Substituído `CP.exec` por chamadas parametrizadas `CP.execFile` e desativada a opção `shell: true` na execução do `amxxpc`, eliminando riscos de injeção de parâmetros e problemas de escape em caminhos de arquivos.
- * **Secure Process Execution & Extraction**: Replaced `CP.exec` shell concatenation with safe `CP.execFile` calls and disabled `shell: true` on `amxxpc` execution, eliminating parameter injection risks and path escaping bugs.*

### Performance & Refactoring
- **Gestão de Memória no Cache de Includes**: Implementado limite de tamanho (LRU com capacidade para 200 arquivos) no cache de conteúdo de arquivos `.inc` no Language Server para conter o uso de RAM.
- * **Include Cache Memory Management**: Implemented a bounded cache size (LRU up to 200 files) for `.inc` files in the Language Server to prevent excessive RAM usage.*
- **Hoisting de Expressões Regulares**: Otimizadas as funções utilitárias de verificação de caracteres (`isAlpha`, `isAlphaNum`, etc.) reutilizando expressões regulares estáticas para reduzir pressão de Garbage Collection.
- * **RegExp Hoisting**: Optimized character checking utility functions by hoisting static regular expressions, reducing Garbage Collection pressure.*

## [Version 1.5.4] - 2026-07-20
### Fixed
- **Intellisense em Variáveis de Loop**: Corrigida a detecção e realce semântico de variáveis declaradas dentro de loops (como `for (new i = 0; ...)`), garantindo auto-complete e "Go to Definition" corretos no corpo das funções.
- * **Loop Variable Intellisense**: Fixed detection and semantic highlighting for variables declared inside loops (such as `for (new i = 0; ...)`), ensuring correct autocomplete and "Go to Definition" within function bodies.*

## [Version 1.5.3] - 2026-06-22
### Fixed
- **Nested Signature Help inside Macros**: Corrigido o bug onde o Signature Help exibia a definição de macros `#define` com parâmetros (ex: `charsmax()`) ao invés de manter o foco na função externa que envelopa a expressão. Agora, o tooltip mantém a assinatura da função ativa.
- * **Nested Signature Help inside Macros**: Fixed a bug where Signature Help would be hijacked by parameterized `#define` macro calls (like `charsmax()`), preventing the outer function signature from remaining visible.*

## [Version 1.5.1] - 2026-05-24
### Fixed
- **Includes Inside Preprocessor Blocks**: Corrigido um bug onde diretivas `#include` indentadas dentro de blocos condicionais não eram reconhecidas, causando perda de auto-complete e highlights nas sub-includes.
- * **Includes Inside Preprocessor Blocks**: Fixed a bug where indented `#include` directives inside conditional blocks were not recognized, causing sub-includes to lose auto-complete and highlighting.*
- **Find All References Duplicate Results**: Corrigido o bug onde `Shift+F12` exibia definições em duplicidade e operava como "Go to Definition". Agora exibe apenas as referências de forma deduplicada e consistente.
- * **Find All References Duplicate Results**: Fixed a bug where `Shift+F12` displayed definitions multiple times and behaved like "Go to Definition". It now only displays occurrences deduplicated consistently.*
- **Find All References com Símbolos Especiais (@)**: O `Shift+F12` agora reconhece corretamente funções que iniciam com o caractere arroba (ex: `@PlacarHostName`).
- * **Find All References with Special Symbols (@)**: Fixed a bug where "Find All References" would fail to find occurrences for functions starting with the at sign (@).*
- **Find All References dentro de Strings (Callbacks)**: Corrigido um bug na busca de referências onde chamadas de funções e callbacks escritas em forma de string (ex: `set_task(4.0, "@ClearResults")`) eram ignoradas e não listadas no "Find All References". O VS Code agora também busca identificadores isolados dentro das strings, como é tradicional no desenvolvimento Pawn.
- * **Find All References inside Strings (Callbacks)**: Fixed a bug in reference search where function calls and callbacks written as strings (e.g., `set_task(4.0, "@ClearResults")`) were ignored and not listed in "Find All References". VS Code now searches for isolated identifiers inside strings as well, as is traditional in Pawn development.*

## [Version 1.5.0] - 2026-05-08
### Added
- **Linux Support**: Adicionado suporte para sistemas Linux.
- * **Linux Support**: Added support for Linux systems.*
- **Official Compiler Download URL**: Alterada a URL de download automático do compilador para a URL oficial de releases do AmxModX no GitHub.
- * **Official Compiler Download URL**: Switch to official AmxModX github release URL for auto compiler download.*

## [Version 1.4.0] - 2026-04-27
### Added
- **Local Variable Hover & Definition**: Agora o "Go to Definition" (Ctrl+Click) e o Hover funcionam para variáveis locais e parâmetros dentro do corpo das funções.
- * **Local Variable Hover & Definition**: Support for "Go to Definition" (Ctrl+Click) and Hover tooltips for local variables and parameters inside function bodies.*

### Fixed
- **Block Comment Parsing**: Corrigido um bug crítico onde chaves `{}` dentro de comentários em bloco `/* */` quebravam o rastreamento de escopo do parser, impedindo a detecção de variáveis locais em funções subsequentes.
- * **Block Comment Parsing**: Fixed a critical bug where braces `{}` inside block comments `/* */` would break the parser's scope tracking, causing functions below them to lose local variable detection.*
- **Robust Comment Stripping**: O parser agora remove corretamente comentários em bloco de linha única (ex: `/* comment */ new x;`) e lida melhor com caracteres escapados em strings ao contar chaves.
- * **Robust Comment Stripping**: The parser now correctly strips single-line block comments (e.g., `/* comment */ new x;`) and handles escaped characters in strings better when counting braces.*
- **Go to Definition URI Parity**: Corrigido um bug onde o "Go to Definition" poderia falhar ou retornar nulo se símbolos em arquivos diferentes estivessem na mesma linha.
- * **Go to Definition URI Parity**: Fixed a bug where "Go to Definition" could fail or return null if symbols in different files shared the same line number.*
- **Highlighting Priority (new const)**: Resolvido o conflito onde variáveis `new const` eram incorretamente classificadas como membros de enum no realce semântico.
- * **Highlighting Priority (new const)**: Resolved a conflict where `new const` variables were incorrectly classified as enum members in semantic highlighting.*

## [Version 1.3.2] - 2026-04-27

### Fixed
- **Single-character Identifiers**: O parser agora identifica corretamente funções e variáveis com apenas uma letra (ex: `new n;`, `public p(){}`).
- * **Single-character Identifiers**: Fixed the parser to correctly identify functions and variables with only one letter (e.g., `new n;`, `public p(){}`).*
- **Compound Variable Modifiers**: Corrigido o erro onde variáveis com múltiplos modificadores (ex: `new const TEST_ARR`) não eram corretamente reconhecidas devido ao stripping parcial de palavras-chave.
- * **Compound Variable Modifiers**: Fixed an error where variables with multiple modifiers (e.g., `new const TEST_ARR`) were not correctly recognized due to partial keyword stripping.*

## [Version 1.3.1] - 2026-04-25
### Fixed
- **Multi-line Variable Parsing**: Corrigido o parser para identificar corretamente variáveis declaradas em múltiplas linhas (ex: `new a, \n b, \n c;`) ou quando os modificadores estão em uma linha e os identificadores em outra (ex: `public stock const \n PluginName[]`).
- * **Multi-line Variable Parsing**: Fixed the parser to correctly identify variables declared across multiple lines (e.g., `new a, \n b, \n c;`) or when modifiers are on one line and identifiers on another (e.g., `public stock const \n PluginName[]`).*
- **String-aware Parsing (URL Fix)**: O parser agora ignora `//` dentro de aspas, evitando que URLs (como `https://...`) quebrem o reconhecimento da declaração ou causem realces semânticos incorretos (ex: destacar `https` como um tipo).
- * **String-aware Parsing (URL Fix)**: The parser now ignores `//` inside strings, preventing URLs (like `https://...`) from breaking declaration recognition or causing incorrect semantic highlighting (e.g., highlighting `https` as a type).*
- **Semicolon Support**: Melhorado o reconhecimento de variáveis que terminam com `;` em declarações multi-linha.
- * **Semicolon Support**: Improved recognition of variables ending with `;` in multi-line declarations.*

## [Version 1.3.0] - 2026-04-25
### Added
- **Dynamic Include Autocomplete**: O autocomplete de `#include` agora escaneia os diretórios reais configurados no `amxxpawn.compiler.includePaths`, oferecendo sugestões precisas de arquivos `.inc`.
- * **Dynamic Include Autocomplete**: `#include` autocomplete now scans the actual directories configured in `amxxpawn.compiler.includePaths`, providing accurate `.inc` file suggestions.*
- **Semantic Usage Highlighting**: Variáveis, argumentos de funções, macros e constantes agora recebem realce semântico em todo o corpo do código, não apenas na declaração.
- * **Semantic Usage Highlighting**: Variables, function arguments, macros, and constants now receive semantic highlighting throughout the code body, not just at declaration.*
- **Tag Type Highlighting**: Implementado realce de cor para tags de tipo (ex: `Float:`, `bool:`, `Trie:`, `Array:`) em variáveis globais, locais e membros de enum.
- * **Tag Type Highlighting**: Implemented color highlighting for type tags (e.g., `Float:`, `bool:`, `Trie:`, `Array:`) in global and local variables, and enum members.*

### Fixed
- **Real-time Semantic Refresh**: A extensão agora solicita ao VS Code que atualize as cores imediatamente após terminar a análise do código (após o delay de 300ms), eliminando a necessidade de fechar/abrir o arquivo para ver as cores atualizadas.
- * **Real-time Semantic Refresh**: The extension now requests VS Code to refresh colors immediately after code analysis finishes (after the 300ms delay), eliminating the need to close/reopen the file to see updated colors.*
- **Global Tag Highlighting**: Qualquer identificador seguido de dois pontos (ex: `bool:`, `Float:`) agora é corretamente identificado como um tipo em qualquer lugar do código, mesmo sem a palavra-chave `new`.
- * **Global Tag Highlighting**: Any identifier followed by a colon (e.g., `bool:`, `Float:`) is now correctly identified as a type anywhere in the code, even without the `new` keyword.*
- **Macro Coloring**: Macros `#define` sem parâmetros agora são corretamente identificadas como `macro` em vez de `variable`, permitindo cores distintas em temas como o Dark Modern.
- * **Macro Coloring**: `#define` macros without parameters are now correctly identified as `macro` instead of `variable`, allowing distinct colors in themes like Dark Modern.*

---

## [Version 1.2.9] - 2026-04-24
### Added
- **Local Variable Autocomplete**: Variáveis locais e parâmetros agora aparecem no autocomplete quando o cursor está dentro do escopo da função.
- *Local variables and parameters now appear in autocomplete when the cursor is within the function scope.*
- **Preprocessor Directive Autocomplete**: Adicionado suporte para completar diretivas ao digitar `#` (ex: `#include`, `#define`, `#pragma`).
- *Added support for completing directives when typing `#` (e.g., `#include`, `#define`, `#pragma`).*
### Fixed
- **Function Parameter Coloring**: Parâmetros de funções agora são corretamente coloridos no editor via Semantic Tokens.
- *Function parameters are now correctly colored in the editor via Semantic Tokens.*
- **Local Variable Coloring**: Variáveis declaradas dentro de funções agora recebem realce semântico de forma robusta.
- *Variables declared inside functions now receive robust semantic highlighting.*

---

## [Version 1.2.8] - 2026-04-05
### Fixed
- **Parser Multi-line Arguments**: Corrigido um bug onde funções com argumentos declarados em múltiplas linhas não eram corretamente identificadas pelo parser, afetando "Go to Definition" e syntax highlighting semântico.
- * **Parser Multi-line Arguments**: Fixed a bug where functions with arguments declared across multiple lines were not correctly identified by the parser, affecting "Go to Definition" and semantic syntax highlighting.*
- **TypeScript moduleResolution**: Alterado `moduleResolution` de `"node"` para `"bundler"` no `tsconfig.json`, resolvendo aviso de depreciação (a opção `node10` será removida no TypeScript 7.0).
- * **TypeScript moduleResolution**: Changed `moduleResolution` from `"node"` to `"bundler"` in `tsconfig.json`, resolving deprecation warning (`node10` will be removed in TypeScript 7.0).*

---

## [Version 1.2.7] - 2026-04-03
### Added
- **Configuração de Erros Inline**: Adicionada a opção `amxxpawn.compiler.inlineErrors` (falso por padrão) para ativar os erros na linha caso você não utilize algo como a extensão Error Lens.
- * **Inline Errors Configuration**: Added the `amxxpawn.compiler.inlineErrors` setting (false by default) to enable inline error display, for users who do not use extensions like Error Lens.*

---

## [Version 1.2.6] - 2026-04-02
### Added
- **AMXXPawn: Create New Plugin (Scaffold)**: Adicionado um gerador de plugins, acessível pela Command Palette.
- * **AMXXPawn: Create New Plugin (Scaffold)**: Added a plugin generator, accessible via Command Palette.*
- **Templates Nativos**: O Scaffold oferece templates (Basic, Menu, Cvar/Command, Event Observer) com inclusão opcional do `#include <reapi>`.
- * **Native Templates**: The Scaffold offers templates (Basic, Menu, Cvar/Command, Event Observer) with optional `#include <reapi>`.*
- **Workflow Automático**: O scaffold fará o download da compilação se a pasta do compilador não for encontrada e gera o arquivo sem salvar para testes imediatos.
- * **Automatic Workflow**: The scaffold will download the compiler if the folder is not found and generates an unsaved file for immediate usage.*

---

## [Version 1.2.5] - 2026-04-02
### Added
- **Auto-Download do Compilador**: Quando nenhum compilador está configurado, a extensão baixa automaticamente o `compiler.zip` do repositório GitHub, extrai e usa — zero configuração necessária.
- * **Auto-Download Compiler**: When no compiler is configured, the extension automatically downloads `compiler.zip` from the GitHub repository, extracts and uses it — zero configuration required.*
- **Find All References**: `Shift+F12` em qualquer símbolo (variável, função, constante) exibe todas as ocorrências no documento atual e nos includes carregados.
- * **Find All References**: `Shift+F12` on any symbol (variable, function, constant) shows all occurrences in the current document and loaded includes.*
- **Rename Symbol**: `F2` em qualquer símbolo renomeia todas as ocorrências no documento atual. Keywords reservadas do Pawn são protegidas contra renomeação acidental.
- * **Rename Symbol**: `F2` on any symbol renames all occurrences in the current document. Reserved Pawn keywords are protected against accidental renaming.*
- **Inline Error Display**: Erros de compilação agora são exibidos diretamente na linha do código como texto inline (ao lado do código), além do sublinhado vermelho tradicional nos diagnósticos.
- * **Inline Error Display**: Compilation errors are now displayed directly on the code line as inline text (next to the code), in addition to the traditional red underline in diagnostics.*
- **Botão de Compilação no Editor**: Adicionado o ícone `▶️` nativo do VS Code na barra de título do editor para compilar o plugin com um clique.
- * **Editor Compile Button**: Added the native VS Code `▶️` icon in the editor title bar to compile the plugin with a single click.*

---

## [Version 1.2.4] - 2026-04-01
### Added
- **Identidade Visual**: Atualização do Logo e de todos os metadados da extensão para fortalecer o projeto e diferenciar de outras versões na loja.
- * **Visual Identity**: Logo and metadata update to strengthen the project and differentiate from other versions in the store.*
- **Performance**: Integração profunda com o moderno empacotador `esbuild`. A extensão foi comprimida de centenas de arquivos para um formato denso de ~14 arquivos, resultando em um **carregamento/ativação quase instantânea** no VS Code. O delay de leitura do HD caiu drasticamente.
- * **Performance**: Deep integration with the modern `esbuild` bundler. The extension was compressed from hundreds of files to a dense format of ~14 files, resulting in **near-instant loading/activation** in VS Code. HDD read delay dropped drastically.*

---

## [Version 1.2.2] - 2026-03-03
### Fixed
- Corrigido o realce semântico de `#include`: a diretiva e o nome do arquivo agora recebem cores distintas.
- *Fixed semantic highlighting for `#include`: the directive and filename now get distinct colors.*
- Corrigido bug onde enums com `{` na mesma linha (ex: `enum _: Name {`) causavam a perda de realce em todo o código abaixo.
- *Fixed a bug where enums with `{` on the same line caused all code below to lose highlighting.*
- Corrigido o reconhecimento de membros de enum com tags (ex: `bool:Member`, `Float:Value`). A tag e o membro agora são identificados separadamente.
- *Fixed recognition of tagged enum members (e.g., `bool:Member`, `Float:Value`). The tag and member are now identified separately.*
- Corrigido o reconhecimento de múltiplas variáveis declaradas na mesma linha (ex: `new Cvar, Cvar2`). Todas as variáveis agora recebem realce.
- *Fixed recognition of multiple variables declared on the same line (e.g., `new Cvar, Cvar2`). All variables now receive highlighting.*

---

## [Version 1.2.1] - 2026-03-02
### Added
- Adicionado suporte a **Inglês** e **Português (PT-BR)**. A extensão agora exibe todas as mensagens, descrições de configuração e saída do compilador no idioma do VS Code do usuário.
- *Added **English** and **Portuguese (PT-BR)** support. The extension now displays all messages, configuration descriptions, and compiler output in the user's VS Code language.*
- Adicionado **Semantic Tokens Provider**: funções, macros (`#define`), variáveis, constantes e valores de `enum` agora são destacados com cores diferentes no editor, de acordo com o tema de cores utilizado.
- *Added **Semantic Tokens Provider**: functions, macros (`#define`), variables, constants, and `enum` values are now highlighted with different colors in the editor, based on the active color theme.*

---

## [Version 1.2.0] - 2026-03-02
### Added
- Adicionado suporte a `enum`: valores de enums agora aparecem no Autocomplete e no `Ctrl+Click` (Ir para Definição).
- *Added `enum` support: enum values now appear in Autocomplete and `Ctrl+Click` (Go to Definition).*
- Adicionados 36 snippets prontos para uso, como `plugin`, `forplayers`, `menu_create`, `sql_threadquery`, entre outros. Basta digitar o prefixo e pressionar `Tab`.
- *Added 36 ready-to-use snippets such as `plugin`, `forplayers`, `menu_create`, `sql_threadquery`, and more. Just type the prefix and press `Tab`.*
### Fixed
- Corrigida a extensão monitorando todos os arquivos do workspace desnecessariamente, o que causava lentidão em projetos grandes. Agora monitora apenas arquivos `.sma` e `.inc`.
- *Fixed the extension unnecessarily watching all files in the workspace, which caused slowdowns in large projects. Now only `.sma` and `.inc` files are monitored.*
- Corrigido o re-parse que acontecia a cada tecla digitada. Agora aguarda 300ms após parar de digitar, resultando em uma experiência muito mais fluida.
- *Fixed re-parsing happening on every keystroke. Now waits 300ms after you stop typing, resulting in a much smoother experience.*
- Corrigido um bug onde o parser perdia o rastreamento de funções quando uma string continha `{` ou `}` (ex: `formatex(msg, charsmax(msg), "{gold}Olá")`).
- *Fixed a bug where the parser lost track of functions when a string contained `{` or `}` (e.g., `formatex(msg, charsmax(msg), "{gold}Hello")`).*
- Corrigido um problema de memória onde arquivos `.inc` que não eram mais usados continuavam carregados na memória.
- *Fixed a memory issue where `.inc` files that were no longer used remained loaded in memory.*
- Adicionado cache de arquivos `.inc`: agora os includes são lidos do disco apenas uma vez. Quando um `.inc` é salvo, o cache é atualizado automaticamente.
- *Added `.inc` file caching: includes are now read from disk only once. When an `.inc` is saved, the cache is automatically updated.*
- Atualizado o uso de APIs depreciadas do VS Code (`workspace.rootPath` → `workspaceFolders`).
- *Updated usage of deprecated VS Code APIs (`workspace.rootPath` → `workspaceFolders`).*
- Removido código morto e dependências internas não utilizadas, reduzindo o tamanho da extensão.
- *Removed dead code and unused internal dependencies, reducing the extension size.*

## [Version 1.1.9] - 2025-08-01
### Fixed
- Corrigido o Autocomplete que exibia sugestões irrelevantes (busca "fuzzy") ao digitar parâmetros de funções. A lógica foi alterada para uma busca exata ("começa com"), resultando em sugestões mais limpas e precisas.
- *Fixed Autocomplete displaying irrelevant suggestions (fuzzy search) when typing function parameters. The logic was changed to a strict "starts with" search, resulting in cleaner and more accurate suggestions.*

## [Version 1.1.8] - 2025-07-26
### Fixed
- Corrigido um bug crítico onde o `Ctrl+Click` (`Ir para Definição`) não funcionava em funções que utilizavam uma tag (ex: `bool:IsVip(id)`).
- *Fixed a critical bug where `Ctrl+Click` (Go to Definition) did not work on functions using a tag (e.g., `bool:IsVip(id)`).*
### Added
- A funcionalidade de *hover* agora exibe a documentação completa da função (comentários `/** ... */`) em vez de apenas a sua assinatura.
- *Hover feature now displays the full function documentation (`/** ... */` comments) instead of just its signature.*

## [Version 1.1.7] - 2025-07-18
### Fixed
- Corrigido um bug visual onde diretivas `#include` com espaços (ex: `#include < fun >`) eram incorretamente sublinhadas como erro.
- *Fixed a visual bug where `#include` directives with spaces (e.g., `#include < fun >`) were incorrectly underlined as errors.*

## [Version 1.1.6] - 2025-07-07
### Fixed
- Inserido novamente o README.md.
- *Inserted README.md*

## [Version 1.1.5] - 2025-07-04
### Fixed
- Corrigido um bug crítico de realce de sintaxe que afetava strings com URLs (http://), especialmente dentro de operadores ternários.
- *Fixed a critical syntax highlighting bug that affected strings with URLs (http://), especially within ternary operators.*

## [Version 1.1.4] - 2025-07-03
### Added
- Aprimorada a Ajuda de Assinatura (`Signature Help`) para suportar parâmetros nomeados e destacar o parâmetro correto.
- *Enhanced Signature Help to support named parameters and highlight the correct parameter.*
- Desativado o Autocomplete dentro de parênteses `()` para evitar sugestões irrelevantes.
- *Disabled Autocomplete inside parentheses `()` to prevent irrelevant suggestions.*

## [Version 1.1.3] - 2025-06-30
### Added
- Tradução do changelog para inglês
- *Changelog translated to English*

## [Version 1.1.2] - 2025-06-30
### Added
- Melhor ajuste no autocomplete e busca de includes e definições
- *Finer tuning for autocomplete and searching for includes and definitions*

## [Version 1.1.1] - 2025-06-30
### Added
- Melhorias no CTRL + CLICK e ajustes para melhor uso e busca
- *Improvements to CTRL + CLICK and adjustments for better usage and searching*

## [Version 1.1.0] - 2025-06-29
### Added
- Bind automática do compilador no F9 adicionada por padrão
- *Automatic compiler binding to F9 added by default*

## [Version 1.0.9] - 2025-06-29
### Added
- Melhorada a saida do compilador com mensagens mais completas de compilação e de erro
- *Improved compiler output with more complete compilation and error messages*

## [Version 1.0.8] - 2025-06-29
### Added
- Atualizada função CTRL + Click para tbm encontrar a função dentro de set_task e etc
- *Updated CTRL + Click feature to also find functions within set_task, etc.*

## [Version 1.0.7] - 2025-06-29
### Added
- Atualizado link com acesso para o github
- *Updated link with access to GitHub*

## [Version 1.0.6] - 2025-06-29
### Added
- Atualizado dependencias do projeto
- *Updated project dependencies*
- Corrigido CTRL + Click que não funcionava corretamente em funções iniciadas com @
- *Fixed CTRL + Click that was not working correctly on functions starting with @*
- Corrigida função do click nas includes (versão web) não entendia funções do reapi
- *Fixed click function on includes (web version) that did not recognize reapi functions*