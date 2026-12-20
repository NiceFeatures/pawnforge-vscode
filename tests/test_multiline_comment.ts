import * as assert from 'assert';
import {
    computeWrapCallCommentEdits,
    computeUnwrapCallCommentEdits,
    computeMultilineCommentEditsForChange,
    TextLineEdit
} from '../src/common/multiline-comment';

function applyEdits(lines: string[], edits: TextLineEdit[]): string[] {
    const result = [...lines];
    const sorted = [...edits].sort((a, b) => {
        if (a.line !== b.line) return b.line - a.line;
        return b.startChar - a.startChar;
    });
    for (const edit of sorted) {
        const line = result[edit.line];
        result[edit.line] =
            line.slice(0, edit.startChar) + edit.newText + line.slice(edit.endChar);
    }
    return result;
}

console.log('========================================================================');
console.log('RUNNING MULTILINE COMMENT TESTS');
console.log('========================================================================\n');

// Test 1: Multi-line log_to_file call with nested calls (exact user scenario)
{
    const lines = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "[MAP_START] map=%s MaxClients=%d | yb_quota=%d",',
        '        mapName,',
        '        MaxClients,',
        '        GetYbQuota(),',
        '        GetYbCvarNum(g_pCvarYbAutovacate),',
        '        GetYbCvarNum(g_pCvarYbKeepSlots)',
        '    );'
    ];
    const edits = computeWrapCallCommentEdits(lines, 0);
    assert.ok(edits, 'Expected edits for multi-line log_to_file call');
    const updated = applyEdits(lines, edits!);
    assert.strictEqual(updated[0], '    /* log_to_file(');
    assert.strictEqual(updated[8], '    ); */');
    console.log('PASS: Test 1 - Wrap multi-line log_to_file with nested calls');
}

// Test 2: Unwrap via Ctrl+/ (which turns `/*` into `// /*`)
{
    const lines = [
        '    // /* log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */'
    ];
    const edits = computeUnwrapCallCommentEdits(lines, 0, true);
    assert.ok(edits, 'Expected unwrap edits for Ctrl+/ toggle');
    const updated = applyEdits(lines, edits!);
    assert.strictEqual(updated[0], '    log_to_file(');
    assert.strictEqual(updated[3], '    );');
    console.log('PASS: Test 2 - Unwrap multi-line call via Ctrl+/ toggle');
}

// Test 3: Unwrap via manual removal of `/*`
{
    const lines = [
        '    log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */'
    ];
    const edits = computeUnwrapCallCommentEdits(lines, 0, false);
    assert.ok(edits, 'Expected unwrap edits for manual /* removal');
    const updated = applyEdits(lines, edits!);
    assert.strictEqual(updated[0], '    log_to_file(');
    assert.strictEqual(updated[3], '    );');
    console.log('PASS: Test 3 - Unwrap multi-line call via manual /* removal');
}

// Test 4: Single-line call should be ignored
{
    const lines = ['    // log_to_file(DEBUG_LOG_FILE, "hello");'];
    assert.strictEqual(computeWrapCallCommentEdits(lines, 0), null);
    console.log('PASS: Test 4 - Single-line call ignored');
}

// Test 5: Unclosed parentheses should be ignored
{
    const lines = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "hello"'
    ];
    assert.strictEqual(computeWrapCallCommentEdits(lines, 0), null);
    console.log('PASS: Test 5 - Unclosed parentheses ignored');
}

// Test 6: Strings with Pawn (`^"`) and C-style (`\"`) escapes containing parens
{
    const lines = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "escaped ^")" + "and \\")"',
        '    );'
    ];
    const edits = computeWrapCallCommentEdits(lines, 0);
    assert.ok(edits, 'Expected edits with escaped quotes inside strings');
    const updated = applyEdits(lines, edits!);
    assert.strictEqual(updated[0], '    /* log_to_file(');
    assert.strictEqual(updated[3], '    ); */');
    console.log('PASS: Test 6 - Escaped quotes in strings respected');
}

// Test 7: Inner single-line AND multi-line `/* ... */` aborts wrap; `"*/"` inside string allowed
{
    const singleLineInner = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE, /* inline comment */',
        '        "test"',
        '    );'
    ];
    assert.strictEqual(computeWrapCallCommentEdits(singleLineInner, 0), null);

    const multiLineInner = [
        '    // log_to_file(',
        '        /* multi-line',
        '           inner comment */',
        '        DEBUG_LOG_FILE',
        '    );'
    ];
    assert.strictEqual(
        computeWrapCallCommentEdits(multiLineInner, 0),
        null,
        'Multi-line inner block comment must abort wrapping'
    );

    const stringWithBlockClose = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "pattern */ inside string"',
        '    );'
    ];
    const edits = computeWrapCallCommentEdits(stringWithBlockClose, 0);
    assert.ok(edits, 'String containing */ should not falsely abort wrapping');
    const updated = applyEdits(stringWithBlockClose, edits!);
    assert.strictEqual(updated[0], '    /* log_to_file(');
    assert.strictEqual(updated[3], '    ); */');
    console.log('PASS: Test 7 - Inner block comments rejected; */ in string allowed');
}

// Test 8: Control structures (if / for / while / switch) ignored
{
    for (const kw of ['if', 'for', 'while', 'switch']) {
        const lines = [
            `    // ${kw} (`,
            '        a && b',
            '    ) {',
            '    }'
        ];
        assert.strictEqual(
            computeWrapCallCommentEdits(lines, 0),
            null,
            `Expected ${kw} to be ignored`
        );
    }
    console.log('PASS: Test 8 - Control structures ignored');
}

// Test 9: Function declarations ignored (keywords and trailing brace)
{
    const declCases = [
        ['// public MyFunc(', '    id,', '    value', ') {'],
        ['// stock MyFunc(', '    id', ')'],
        ['// native MyFunc(', '    id', ');'],
        ['// forward MyFunc(', '    id', ');'],
        ['// MyFunc(', '    id', ')', '{', '    return 1;', '}']
    ];
    for (const lines of declCases) {
        assert.strictEqual(
            computeWrapCallCommentEdits(lines, 0),
            null,
            `Expected declaration to be ignored: ${lines[0]}`
        );
    }
    console.log('PASS: Test 9 - Function declarations ignored');
}

// Test 10: Simple assignment multi-line call
{
    const assignLines = [
        '    // result = MyFunc(',
        '        a,',
        '        b',
        '    );'
    ];
    const edits = computeWrapCallCommentEdits(assignLines, 0);
    assert.ok(edits, 'Expected edits for simple assignment multi-line call');
    const updated = applyEdits(assignLines, edits!);
    assert.strictEqual(updated[0], '    /* result = MyFunc(');
    assert.strictEqual(updated[3], '    ); */');
    console.log('PASS: Test 10 - Simple assignment multi-line call wrapped');
}

// Test 11: Bug #1 - Manual `/*` removal via Backspace x2 (rangeLength === 1 each) and Delete x2
{
    // Backspace 1: `    /*log_to_file(` -> `    /log_to_file(` (rangeLength=1 at col 5)
    const afterBs1 = [
        '    /log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */'
    ];
    assert.strictEqual(
        computeMultilineCommentEditsForChange(afterBs1, {
            line: 0,
            startChar: 5,
            endChar: 6,
            rangeLength: 1,
            text: ''
        }),
        null,
        'First backspace leaving / should not trigger unwrap prematurely'
    );

    // Backspace 2: `    /log_to_file(` -> `    log_to_file(` (rangeLength=1 at col 4)
    const afterBs2 = [
        '    log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */'
    ];
    const editsBs2 = computeMultilineCommentEditsForChange(afterBs2, {
        line: 0,
        startChar: 4,
        endChar: 5,
        rangeLength: 1,
        text: ''
    });
    assert.ok(editsBs2, 'Second backspace removing / must unwrap closing */');
    const updatedBs2 = applyEdits(afterBs2, editsBs2!);
    assert.strictEqual(updatedBs2[0], '    log_to_file(');
    assert.strictEqual(updatedBs2[3], '    );');

    // Backspace x2 when there was a space after `/*` (`    /* log_to_file(` -> `     log_to_file(`)
    const afterBs2WithSpace = [
        '     log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */'
    ];
    const editsSpace = computeMultilineCommentEditsForChange(afterBs2WithSpace, {
        line: 0,
        startChar: 4,
        endChar: 5,
        rangeLength: 1,
        text: ''
    });
    assert.ok(editsSpace, 'Backspace x2 on `/* ` must unwrap closing */');
    assert.strictEqual(applyEdits(afterBs2WithSpace, editsSpace!)[3], '    );');

    console.log('PASS: Test 11 - Manual /* removal via Backspace x2 (rangeLength=1)');
}

// Test 12: Full dispatcher round-trip for manual `//` typing and `Ctrl+/` toggle
{
    // Step 1: Manual typing second `/` produces `    //log_to_file(`
    const afterSecondSlash = [
        '    //log_to_file(',
        '        DEBUG_LOG_FILE',
        '    )'
    ];
    const wrapEdits = computeMultilineCommentEditsForChange(afterSecondSlash, {
        line: 0,
        startChar: 5,
        endChar: 5,
        rangeLength: 0,
        text: '/'
    });
    assert.ok(wrapEdits, 'Typing second / should trigger wrap');
    const wrapped = applyEdits(afterSecondSlash, wrapEdits!);
    assert.strictEqual(wrapped[0], '    /*log_to_file(');
    assert.strictEqual(wrapped[2], '    ) */');

    // Step 2: Ctrl+/ inserts `// ` before `/*log_to_file(` -> `    // /*log_to_file(`
    const afterCtrlSlash = [
        '    // /*log_to_file(',
        '        DEBUG_LOG_FILE',
        '    ) */'
    ];
    const unwrapEdits = computeMultilineCommentEditsForChange(afterCtrlSlash, {
        line: 0,
        startChar: 4,
        endChar: 4,
        rangeLength: 0,
        text: '// '
    });
    assert.ok(unwrapEdits, 'Ctrl+/ on /* should trigger unwrap');
    const unwrapped = applyEdits(afterCtrlSlash, unwrapEdits!);
    assert.strictEqual(unwrapped[0], '    log_to_file(');
    assert.strictEqual(unwrapped[2], '    )');
    console.log('PASS: Test 12 - Dispatcher round-trip (manual // + Ctrl+/)');
}

// Test 13: Bug #3 - Call already inside an outer `/* ... */` block comment is ignored
{
    const outerWrapLines = [
        '/*',
        '    // log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    );',
        '*/'
    ];
    assert.strictEqual(
        computeWrapCallCommentEdits(outerWrapLines, 1),
        null,
        'Must not wrap a call already inside an outer /* ... */ block'
    );

    const outerUnwrapLines = [
        '/*',
        '    log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */'
    ];
    assert.strictEqual(
        computeUnwrapCallCommentEdits(outerUnwrapLines, 1, false),
        null,
        'Must not strip closing */ belonging to an outer block comment'
    );
    console.log('PASS: Test 13 - Calls inside outer /* ... */ ignored');
}

// Test 14: Bug #4 - Trailing `//` comment on closing line wraps & unwraps symmetrically
{
    const withSemiAndComment = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); // log map start'
    ];
    const wrapEdits = computeWrapCallCommentEdits(withSemiAndComment, 0);
    assert.ok(wrapEdits, 'Expected wrap with trailing // comment');
    const wrapped = applyEdits(withSemiAndComment, wrapEdits!);
    assert.strictEqual(wrapped[0], '    /* log_to_file(');
    assert.strictEqual(wrapped[3], '    ); */ // log map start');

    // Now unwrap via Ctrl+/
    const toggled = [
        '    // /* log_to_file(',
        '        DEBUG_LOG_FILE,',
        '        "test"',
        '    ); */ // log map start'
    ];
    const unwrapEdits = computeUnwrapCallCommentEdits(toggled, 0, true);
    assert.ok(unwrapEdits, 'Expected symmetric unwrap with trailing // comment');
    const unwrapped = applyEdits(toggled, unwrapEdits!);
    assert.strictEqual(unwrapped[0], '    log_to_file(');
    assert.strictEqual(unwrapped[3], '    ); // log map start');

    // Without semicolon + trailing comment
    const noSemiAndComment = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE',
        '    ) // debug'
    ];
    const wrapNoSemi = applyEdits(noSemiAndComment, computeWrapCallCommentEdits(noSemiAndComment, 0)!);
    assert.strictEqual(wrapNoSemi[2], '    ) */ // debug');
    console.log('PASS: Test 14 - Trailing // comment on closing line wraps & unwraps symmetrically');
}

// Test 15: Extra statement after `);` vs continuing expression after `)`
{
    const withSecondStmt = [
        '    // log_to_file(',
        '        DEBUG_LOG_FILE',
        '    ); next_call();'
    ];
    const wrapEdits = computeWrapCallCommentEdits(withSecondStmt, 0);
    assert.ok(wrapEdits, 'Expected wrap stopping right after `;`');
    const wrapped = applyEdits(withSecondStmt, wrapEdits!);
    assert.strictEqual(wrapped[2], '    ); */ next_call();');

    const toggled = [
        '    // /* log_to_file(',
        '        DEBUG_LOG_FILE',
        '    ); */ next_call();'
    ];
    const unwrapped = applyEdits(toggled, computeUnwrapCallCommentEdits(toggled, 0, true)!);
    assert.strictEqual(unwrapped[2], '    ); next_call();');

    const continuingExpr = [
        '    // MyFunc(',
        '        a,',
        '        b',
        '    ) + 1;'
    ];
    assert.strictEqual(
        computeWrapCallCommentEdits(continuingExpr, 0),
        null,
        'Continuing expression after ) without ; must not be partially wrapped'
    );
    console.log('PASS: Test 15 - Extra statement after ); preserved; continuing expression ignored');
}

console.log('\nALL MULTILINE COMMENT TESTS PASSED!');
