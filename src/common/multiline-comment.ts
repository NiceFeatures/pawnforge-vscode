'use strict';

export interface TextLineEdit {
    line: number;
    startChar: number;
    endChar: number;
    newText: string;
}

export interface DocumentLineChange {
    line: number;
    startChar: number;
    endChar: number;
    rangeLength: number;
    text: string;
}

const EXCLUDED_KEYWORDS = new Set(['if', 'for', 'while', 'switch', 'public', 'stock', 'native', 'forward']);
const CALL_START_REGEX = /^(?:\s*(?:[A-Za-z_@]\w*\s*:\s*|\w+\s*=\s*)?)([A-Za-z_@]\w*)\s*\(/;
const DECLARATION_PREFIX_REGEX = /^\s*(?:public|stock|native|forward)\b/;
const COMMENT_OPEN_LINE_REGEX = /^(\s*)\/\/(\s?)/;
const DOUBLE_COMMENTED_BLOCK_REGEX = /^(\s*)\/\/(\s*)\/\*(\s?)/;

interface ParenScanResult {
    closingLine: number;
    statementEndCol: number;
    followedByBrace: boolean;
}

/**
 * Returns true if `targetLine` begins inside an already-open outer block comment (`/* ... *\/`).
 */
export function isLineInsideBlockComment(lines: string[], targetLine: number): boolean {
    let inBlockComment = false;

    for (let lineIdx = 0; lineIdx < targetLine && lineIdx < lines.length; lineIdx++) {
        const line = lines[lineIdx];
        let inString = false;
        let quote = '';

        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            const next = line[i + 1];

            if (inBlockComment) {
                if (ch === '*' && next === '/') {
                    inBlockComment = false;
                    i++;
                }
                continue;
            }

            if (inString) {
                if ((ch === '^' || ch === '\\') && i + 1 < line.length) {
                    i++;
                    continue;
                }
                if (ch === quote) {
                    inString = false;
                }
                continue;
            }

            if (ch === '/' && next === '/') {
                break;
            }

            if (ch === '/' && next === '*') {
                inBlockComment = true;
                i++;
                continue;
            }

            if (ch === '"' || ch === "'") {
                inString = true;
                quote = ch;
            }
        }
    }

    return inBlockComment;
}

/**
 * Scans a single line for parentheses while ignoring strings (`^"` / `\"`),
 * char literals, and `//` line comments. Flags `hasInnerBlockComment` if any
 * `/*` or `*\/` token appears outside strings and line comments.
 */
function scanLineForParens(
    line: string,
    startCol: number,
    initialDepth: number
): { depth: number; closingCol: number; hasInnerBlockComment: boolean } {
    let depth = initialDepth;
    let inString = false;
    let quote = '';

    for (let i = startCol; i < line.length; i++) {
        const ch = line[i];
        const next = line[i + 1];

        if (inString) {
            if ((ch === '^' || ch === '\\') && i + 1 < line.length) {
                i++;
                continue;
            }
            if (ch === quote) {
                inString = false;
            }
            continue;
        }

        if (ch === '/' && next === '/') {
            break;
        }

        if ((ch === '/' && next === '*') || (ch === '*' && next === '/')) {
            return { depth, closingCol: -1, hasInnerBlockComment: true };
        }

        if (ch === '"' || ch === "'") {
            inString = true;
            quote = ch;
            continue;
        }

        if (ch === '(') {
            depth++;
        } else if (ch === ')') {
            depth--;
            if (depth === 0) {
                return { depth, closingCol: i, hasInnerBlockComment: false };
            }
        }
    }

    return { depth, closingCol: -1, hasInnerBlockComment: false };
}

function isExcludedCallLine(codeAfterComment: string): boolean {
    if (DECLARATION_PREFIX_REGEX.test(codeAfterComment)) {
        return true;
    }

    const match = CALL_START_REGEX.exec(codeAfterComment);
    if (!match) {
        return true;
    }

    const identifier = match[1];
    return EXCLUDED_KEYWORDS.has(identifier);
}

function findMultiLineCallEnd(lines: string[], startLine: number, codeStartCol: number): ParenScanResult | null {
    const firstLine = lines[startLine];
    const codePart = firstLine.slice(codeStartCol);

    if (isExcludedCallLine(codePart)) {
        return null;
    }

    const firstScan = scanLineForParens(firstLine, codeStartCol, 0);
    if (firstScan.hasInnerBlockComment) {
        return null;
    }
    // Single-line call or no opening paren found
    if (firstScan.closingCol !== -1 || firstScan.depth <= 0) {
        return null;
    }

    let depth = firstScan.depth;

    for (let i = startLine + 1; i < lines.length; i++) {
        const line = lines[i];
        const scan = scanLineForParens(line, 0, depth);
        depth = scan.depth;

        if (scan.hasInnerBlockComment) {
            return null;
        }

        if (scan.closingCol !== -1) {
            const afterParen = line.slice(scan.closingCol + 1);
            const semiMatch = /^\s*;/.exec(afterParen);
            const statementEndCol = semiMatch
                ? scan.closingCol + 1 + semiMatch[0].length
                : scan.closingCol + 1;

            const trailingAfterStmt = line.slice(statementEndCol).trim();

            // Reject expressions or blocks continuing after `)` without `;` (e.g. `) + 1`, `) {`)
            if (!semiMatch && trailingAfterStmt.length > 0 && !trailingAfterStmt.startsWith('//')) {
                return null;
            }

            // Check if followed by `{` on the next non-empty line (function declaration without keyword)
            let followedByBrace = false;
            if (!semiMatch) {
                for (let j = i + 1; j < lines.length; j++) {
                    const nextTrimmed = lines[j].replace(/\/\/.*$/, '').trim();
                    if (!nextTrimmed) {
                        continue;
                    }
                    followedByBrace = nextTrimmed.startsWith('{');
                    break;
                }
            }

            return {
                closingLine: i,
                statementEndCol,
                followedByBrace
            };
        }
    }

    return null;
}

/**
 * Given the document lines after a single-line comment edit at `lineIndex`,
 * returns the minimal edits needed to convert `//` into a multi-line `/* ... *\/`
 * block comment when commenting a multi-line function call.
 */
export function computeWrapCallCommentEdits(lines: string[], lineIndex: number): TextLineEdit[] | null {
    if (lineIndex < 0 || lineIndex >= lines.length) {
        return null;
    }

    if (isLineInsideBlockComment(lines, lineIndex)) {
        return null;
    }

    const line = lines[lineIndex];
    const match = COMMENT_OPEN_LINE_REGEX.exec(line);
    if (!match) {
        return null;
    }

    const indent = match[1];
    const afterSlash = match[0].length;
    const codeAfterComment = line.slice(afterSlash);

    // Avoid converting already-block-commented lines (handled by uncomment logic)
    if (codeAfterComment.trimStart().startsWith('/*')) {
        return null;
    }

    const callEnd = findMultiLineCallEnd(lines, lineIndex, afterSlash);
    if (!callEnd || callEnd.followedByBrace) {
        return null;
    }

    return [
        {
            line: lineIndex,
            startChar: indent.length,
            endChar: indent.length + 2,
            newText: '/*'
        },
        {
            line: callEnd.closingLine,
            startChar: callEnd.statementEndCol,
            endChar: callEnd.statementEndCol,
            newText: ' */'
        }
    ];
}

/**
 * Finds the matching closing ` *\/` or `*\/` for an uncommented opening `/*` on `lineIndex`
 * and removes both the remaining opening marker (if `Ctrl+/` produced `// /*`) and the
 * closing `*\/` on the end of the multi-line call.
 */
export function computeUnwrapCallCommentEdits(
    lines: string[],
    lineIndex: number,
    viaLineCommentToggle: boolean
): TextLineEdit[] | null {
    if (lineIndex < 0 || lineIndex >= lines.length) {
        return null;
    }

    if (isLineInsideBlockComment(lines, lineIndex)) {
        return null;
    }

    const line = lines[lineIndex];
    let codeStartCol = 0;
    let openingEdit: TextLineEdit | null = null;

    if (viaLineCommentToggle) {
        const match = DOUBLE_COMMENTED_BLOCK_REGEX.exec(line);
        if (!match) {
            return null;
        }
        codeStartCol = match[0].length;
        openingEdit = {
            line: lineIndex,
            startChar: match[1].length,
            endChar: match[0].length,
            newText: ''
        };
    } else {
        const indentLen = line.length - line.trimStart().length;
        codeStartCol = indentLen;
    }

    const codePart = line.slice(codeStartCol);
    if (isExcludedCallLine(codePart)) {
        return null;
    }

    const firstScan = scanLineForParens(line, codeStartCol, 0);
    if (firstScan.hasInnerBlockComment || firstScan.closingCol !== -1 || firstScan.depth <= 0) {
        return null;
    }

    let depth = firstScan.depth;

    for (let i = lineIndex + 1; i < lines.length; i++) {
        const curLine = lines[i];
        const scan = scanLineForParens(curLine, 0, depth);
        depth = scan.depth;

        if (scan.hasInnerBlockComment) {
            return null;
        }

        if (scan.closingCol !== -1) {
            const afterClose = curLine.slice(scan.closingCol + 1);
            const closeCommentMatch = /^(\s*;?\s*)\*\//.exec(afterClose);
            if (!closeCommentMatch) {
                return null;
            }

            const markerEnd = scan.closingCol + 1 + closeCommentMatch[0].length;
            const rawPrefix = closeCommentMatch[1];
            const removeStart = rawPrefix.endsWith(' ')
                ? markerEnd - 3
                : markerEnd - 2;

            const edits: TextLineEdit[] = [];
            if (openingEdit) {
                edits.push(openingEdit);
            }
            edits.push({
                line: i,
                startChar: removeStart,
                endChar: markerEnd,
                newText: ''
            });
            return edits;
        }
    }

    return null;
}

/**
 * Pure dispatcher for single-line text document changes in VS Code.
 * Handles manual `//` typing, `Ctrl+/` line-comment toggling (wrap & unwrap),
 * and manual `/*` deletion (both selection delete and character-by-character Backspace/Delete).
 */
export function computeMultilineCommentEditsForChange(
    lines: string[],
    change: DocumentLineChange
): TextLineEdit[] | null {
    if (change.line < 0 || change.line >= lines.length) {
        return null;
    }

    const lineText = lines[change.line];
    const indentLen = lineText.length - lineText.trimStart().length;

    const isSlashInsert =
        (change.text === '/' || change.text === '//' || change.text === '// ') &&
        change.startChar <= indentLen + 2;

    if (isSlashInsert) {
        if (/^\s*\/\//.test(lineText)) {
            if (/^\s*\/\/\s*\/\*/.test(lineText)) {
                return computeUnwrapCallCommentEdits(lines, change.line, true);
            }
            return computeWrapCallCommentEdits(lines, change.line);
        }
        return null;
    }

    const isLeadingDeletion =
        change.text === '' &&
        change.rangeLength >= 1 &&
        change.startChar <= indentLen + 1;

    if (isLeadingDeletion) {
        return computeUnwrapCallCommentEdits(lines, change.line, false);
    }

    return null;
}
