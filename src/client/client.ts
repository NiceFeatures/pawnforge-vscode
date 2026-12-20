'use strict';

import * as Path from 'path';
import * as VSC from 'vscode';
import {
    LanguageClient,
    LanguageClientOptions,
    ServerOptions,
    TransportKind
} from 'vscode-languageclient/node';
import * as Commands from './commands';
import {
    computeMultilineCommentEditsForChange
} from '../common/multiline-comment';

let client: LanguageClient;
let diagnosticCollection: VSC.DiagnosticCollection;
let isApplyingMultilineCommentEdit = false;

export function activate(ctx: VSC.ExtensionContext) {
    const serverModulePath = ctx.asAbsolutePath(Path.join('dist', 'server.js'));
    const debugOptions = { execArgv: ['--nolazy', '--inspect=5858'] };

    const serverOptions: ServerOptions = {
        run: { module: serverModulePath, transport: TransportKind.ipc },
        debug: {
            module: serverModulePath,
            transport: TransportKind.ipc,
            options: debugOptions
        }
    };

    const clientOptions: LanguageClientOptions = {
        documentSelector: [{ scheme: 'file', language: 'amxxpawn' }],
        synchronize: {
            configurationSection: 'amxxpawn',
            fileEvents: VSC.workspace.createFileSystemWatcher('**/*.{sma,inc}')
        },
        initializationOptions: {
            globalStoragePath: ctx.globalStorageUri.fsPath
        }
    };

    client = new LanguageClient(
        'amxxpawn',
        'AMXXPawn Language Service',
        serverOptions,
        clientOptions
    );

    client.start();

    const outputChannel = VSC.window.createOutputChannel('AMXXPC Output / AMXXPawn');
    diagnosticCollection = VSC.languages.createDiagnosticCollection('amxxpawn');
    
    const onCompilerDownloaded = () => {
        try { client.sendNotification('amxxpawn/reparseAll'); } catch { /* ignore */ }
    };
    const commandCompile = VSC.commands.registerCommand('amxxpawn.compile', Commands.compile.bind(null, outputChannel, diagnosticCollection, ctx, onCompilerDownloaded));
    const commandCompileLocal = VSC.commands.registerCommand('amxxpawn.compileLocal', Commands.compileLocal.bind(null, outputChannel, diagnosticCollection));
    const commandCreatePlugin = VSC.commands.registerCommand('amxxpawn.createPlugin', Commands.createPlugin.bind(null, ctx, onCompilerDownloaded));

    const statusBarItem = Commands.registerCompileStatusBarItem(ctx);
    Commands.updateCompileStatusBarItemVisibility(VSC.window.activeTextEditor);

    VSC.window.onDidChangeActiveTextEditor(editor => {
        Commands.updateCompileStatusBarItemVisibility(editor);
    });

    VSC.workspace.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration('amxxpawn')) {
            Commands.clearClientCompilerCache();
        }
    });

    const fileWatcher = VSC.workspace.createFileSystemWatcher('**/*.inc');
    fileWatcher.onDidCreate(() => Commands.clearClientCompilerCache());
    fileWatcher.onDidDelete(() => Commands.clearClientCompilerCache());

    VSC.workspace.onDidChangeTextDocument(onDidChangeTextDocument);
    
    ctx.subscriptions.push(
        client,
        diagnosticCollection,
        commandCompile,
        commandCompileLocal,
        commandCreatePlugin,
        outputChannel,
        statusBarItem,
        fileWatcher
    );
}

function onDidChangeTextDocument(ev: VSC.TextDocumentChangeEvent) {
    if (ev.document.languageId !== 'amxxpawn') {
        return;
    }
    diagnosticCollection.delete(ev.document.uri);
    VSC.window.visibleTextEditors.forEach(e => {
        if (e.document.uri.fsPath === ev.document.uri.fsPath) {
            e.setDecorations(Commands.inlineErrorDecorationType, []);
        }
    });

    handleMultilineCallComment(ev);
}

function handleMultilineCallComment(ev: VSC.TextDocumentChangeEvent) {
    if (isApplyingMultilineCommentEdit) {
        return;
    }
    if (
        ev.reason === VSC.TextDocumentChangeReason.Undo ||
        ev.reason === VSC.TextDocumentChangeReason.Redo
    ) {
        return;
    }
    if (ev.contentChanges.length !== 1) {
        return;
    }

    const change = ev.contentChanges[0];
    if (change.range.start.line !== change.range.end.line) {
        return;
    }

    const lineIndex = change.range.start.line;
    const doc = ev.document;
    const lines = getDocumentLines(doc);

    const edits = computeMultilineCommentEditsForChange(lines, {
        line: lineIndex,
        startChar: change.range.start.character,
        endChar: change.range.end.character,
        rangeLength: change.rangeLength,
        text: change.text
    });

    if (!edits || edits.length === 0) {
        return;
    }

    const editor = VSC.window.visibleTextEditors.find(
        e => e.document.uri.toString() === doc.uri.toString()
    );
    if (!editor) {
        return;
    }

    isApplyingMultilineCommentEdit = true;
    editor
        .edit(
            editBuilder => {
                for (const edit of edits!) {
                    const range = new VSC.Range(
                        edit.line,
                        edit.startChar,
                        edit.line,
                        edit.endChar
                    );
                    editBuilder.replace(range, edit.newText);
                }
            },
            { undoStopBefore: false, undoStopAfter: true }
        )
        .then(
            () => {
                isApplyingMultilineCommentEdit = false;
            },
            () => {
                isApplyingMultilineCommentEdit = false;
            }
        );
}

function getDocumentLines(doc: VSC.TextDocument): string[] {
    const lines: string[] = [];
    for (let i = 0; i < doc.lineCount; i++) {
        lines.push(doc.lineAt(i).text);
    }
    return lines;
}

export function deactivate(): Thenable<void> | undefined {
    if (!client) {
        return undefined;
    }

    return client.stop();
}