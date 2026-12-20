---
layout: default
title: Início
---

<section class="hero">
  <div>
    <div class="hero-eyebrow">VS Code &amp; Open VSX · AMX Mod X / Pawn</div>
    <h1>IDE moderna para scripting <span>AMX Mod X</span> no VS Code.</h1>
    <p class="hero-lead">
      IntelliSense rápido, navegação entre <code>.inc</code> e <code>.sma</code>, compilação integrada com auto-download do <code>amxxpc</code> e automações feitas para plugins de Counter-Strike 1.6 e GoldSrc.
    </p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge" target="_blank" rel="noopener">Instalar no VS Code</a>
      <a class="btn btn-secondary" href="https://open-vsx.org/extension/iceeedR/pawnforge" target="_blank" rel="noopener">Abrir no Open VSX</a>
      <a class="btn btn-secondary" href="{{ '/CHANGELOG.html' | relative_url }}">Ver Changelog</a>
    </div>
    <div class="badge-row">
      <a href="https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge" target="_blank" rel="noopener">
        <img alt="Visual Studio Marketplace Version" src="https://img.shields.io/visual-studio-marketplace/v/iceeedR.pawnforge?style=flat-square&color=22c55e&label=VS%20Marketplace" />
      </a>
      <a href="https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge" target="_blank" rel="noopener">
        <img alt="Visual Studio Marketplace Installs" src="https://img.shields.io/visual-studio-marketplace/i/iceeedR.pawnforge?style=flat-square&color=15803d&label=Installs" />
      </a>
      <a href="https://open-vsx.org/extension/iceeedR/pawnforge" target="_blank" rel="noopener">
        <img alt="Open VSX Downloads" src="https://img.shields.io/open-vsx/dt/iceeedR/pawnforge?style=flat-square&color=15803d&label=Open%20VSX" />
      </a>
    </div>
  </div>

  <div class="editor-preview" aria-label="Exemplo de código AMXX Pawn no PawnForge">
    <div class="editor-bar">
      <span class="editor-dots"><i></i><i></i><i></i></span>
      <span>plugin_bot_manager.sma</span>
      <span class="editor-status">✓ AMXX: OK (0.04s)</span>
    </div>
    <pre class="editor-code"><code><span class="tok-pp">#include</span> <span class="tok-str">&lt;amxmodx&gt;</span>

<span class="tok-kw">public</span> <span class="tok-fn">plugin_init</span>()
{
    <span class="tok-fn">register_plugin</span>(<span class="tok-str">"Bot Manager"</span>, <span class="tok-str">"1.6.1"</span>, <span class="tok-str">"NiceFeatures"</span>);

    <span class="tok-cm">/* log_to_file(
        DEBUG_LOG_FILE,
        "[MAP_START] map=%s MaxClients=%d",
        mapName,
        MaxClients
    ); */</span>
}</code></pre>
  </div>
</section>

<section class="release-strip">
  <div class="release-strip-content">
    <span class="release-label">Novidade · v1.6.1</span>
    <h2>Auto Block-Comment em chamadas multi-linha</h2>
    <p>
      Comentar a 1ª linha de uma chamada multi-linha (digitando <code>//</code> ou usando <code>Ctrl+/</code>) envolve toda a chamada automaticamente em <code>/* ... */</code> — e descomentar a 1ª linha remove o <code>*/</code> final de forma simétrica, sem quebrar a compilação.
    </p>
  </div>
  <a class="btn btn-secondary" href="{{ '/CHANGELOG.html' | relative_url }}">Histórico completo →</a>
</section>

## Principais Recursos

<div class="feature-columns">
  <div class="feature-panel">
    <h3>IntelliSense &amp; Navegação</h3>
    <ul>
      <li><strong>Autocomplete &amp; Hover:</strong> funções, macros, enums, constantes e documentação <code>/** ... */</code>.</li>
      <li><strong>Go to Definition (<code>Ctrl+Click</code>):</strong> salta para funções (inclusive em <code>set_task</code>), variáveis e <code>#define</code>.</li>
      <li><strong>Go to References (<code>Shift+F12</code>):</strong> busca entre <code>.inc</code> e <code>.sma</code> com isolamento de escopo local.</li>
      <li><strong>Rename (<code>F2</code>) &amp; Workspace Symbols (<code>Ctrl+T</code>):</strong> refatoração segura em todo o projeto.</li>
    </ul>
  </div>

  <div class="feature-panel">
    <h3>Compilação &amp; Diagnósticos</h3>
    <ul>
      <li><strong>Zero Configuration:</strong> download automático do compilador <code>amxxpc</code> na primeira compilação.</li>
      <li><strong>Compatível com <code>amxx-nova-pc</code>:</strong> suporte a flags modernas e detecção de erros fatais.</li>
      <li><strong>Status Bar &amp; Inline Errors:</strong> tempo de build em tempo real e erros direto na linha do código.</li>
      <li><strong>Includes com Glob (<code>**</code>) e <code>${env:...}</code>:</strong> suporte a subpastas e variáveis de ambiente.</li>
    </ul>
  </div>

  <div class="feature-panel">
    <h3>Produtividade Pawn</h3>
    <ul>
      <li><strong>Auto Block-Comment:</strong> converte <code>//</code> em <code>/* ... */</code> em chamadas multi-linha automaticamente.</li>
      <li><strong>Folding Ranges &amp; Highlight:</strong> recolhimento para <code>#if/#endif</code>, <code>enum</code>, blocos e destaque de ocorrências.</li>
      <li><strong>Plugin Scaffold:</strong> geração rápida de plugins com menus, cvars e hooks.</li>
      <li><strong>LSP de alta performance:</strong> lookups <code>O(1)</code> por mapa e cache reativo de includes.</li>
    </ul>
  </div>
</div>

## Instalação

1. Abra o [Visual Studio Code](https://code.visualstudio.com/) (ou editor compatível com Open VSX).
2. Acesse a aba **Extensions** (`Ctrl+Shift+X`) e pesquise por **PawnForge** (`iceeedR.pawnforge`).
3. Clique em **Install** e comece a editar arquivos `.sma` e `.inc`.

Você também pode instalar diretamente pelo [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=iceeedR.pawnforge), pelo [Open VSX Registry](https://open-vsx.org/extension/iceeedR/pawnforge) ou baixando o `.vsix` em [GitHub Releases](https://github.com/NiceFeatures/pawnforge-vscode/releases).

## Configuração (Opcional)

Por padrão, o PawnForge **baixa e configura o compilador AMXX automaticamente**. Caso queira apontar um compilador próprio ou diretórios extras de include, adicione no seu `settings.json`:

```json
{
    "amxxpawn.compiler.executablePath": "${env:HLDS_PATH}/cstrike/addons/amxmodx/scripting/amxxpc.exe",
    "amxxpawn.compiler.globalIncludePaths": [
        "${env:HLDS_PATH}/cstrike/addons/amxmodx/scripting/include/**"
    ],
    "amxxpawn.compiler.includePaths": [
        "${workspaceFolder}/include/**"
    ],
    "amxxpawn.compiler.inlineErrors": false,
    "amxxpawn.language.reparseInterval": 300,
    "editor.wordBasedSuggestions": "off"
}
```

**Variáveis e globs suportados:** `${workspaceFolder}`, `${workspaceRoot}`, `${fileDirname}`, `${env:VAR_NAME}`, `**` e `*`.

## Atalhos & Comandos

| Atalho / Ação | Comando | Descrição |
|---------------|---------|-----------|
| `F9` / Botão Play | **AMXXPawn: Compile Plugin** | Compila o arquivo `.sma` atual usando o compilador configurado ou automático |
| `Ctrl+Click` | **Go to Definition / References** | Vai para a definição (ou abre referências se clicado na própria definição) |
| `Shift+F12` | **Find All References** | Lista todas as ocorrências do símbolo no workspace e includes |
| `F2` | **Rename Symbol** | Renomeia variáveis, funções e constantes com proteção de palavras-chave |
| `Ctrl+T` | **Workspace Symbols** | Busca global rápida por qualquer símbolo do projeto |
| `Ctrl+/` ou `//` | **Smart Multi-line Comment** | Envolve e desfaz `/* ... */` automaticamente em chamadas multi-linha |

## Desenvolvimento & Contribuição

```bash
git clone https://github.com/NiceFeatures/pawnforge-vscode.git
cd pawnforge-vscode
npm install
npm run esbuild
npm test
```

Abra a pasta no VS Code e pressione `F5` para iniciar a extensão em modo de depuração.

## Créditos & Licença

O PawnForge é uma evolução e modernização da base originalmente criada por **KliPPy**. Todo o projeto é distribuído sob licença **GPL-3.0**.
