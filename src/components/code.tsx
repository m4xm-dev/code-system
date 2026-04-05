//* finished

import { useMemo, memo, JSX } from 'react';

type TokenType = keyof typeof THEME;

const THEME = {
    comment: "text-gray-500 italic",
    string: "text-green-500",
    keyword: "text-red-400",
    number: "text-orange-400",
    function: "text-purple-400",
    property: "text-yellow-400",
    operator: "text-pink-500",
    punctuation: "text-cyan-500",
    variable: "text-slate-300",
    default: "text-slate-300"
};

const MASTER_REGEX = /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|from|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|this|super|null|undefined|true|false|interface|type|enum|implements|public|private|protected|readonly|static|abstract|as|is|keyof|never|unknown|any|void|number|string|boolean|object|symbol|bigint)\b|\b\d+\.?\d*\b|\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()|\.[a-zA-Z_$][a-zA-Z0-9_$]*|===|!==|==|!=|<=|>=|&&|\|\||[+\-*/%=<>!&|^~?:]|[{}[\]();,.])/gm;

const RULES: { type: TokenType; regex: RegExp }[] = [
    { type: "comment", regex: /^(\/\/.*|\/\*[\s\S]*?\*\/)$/ },
    { type: "string", regex: /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)$/ },
    { type: "keyword", regex: /^\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|from|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|this|super|null|undefined|true|false|interface|type|enum|implements|public|private|protected|readonly|static|abstract|as|is|keyof|never|unknown|any|void|number|string|boolean|object|symbol|bigint)\b$/ },
    { type: "number", regex: /^\d+\.?\d*$/ },
    { type: "property", regex: /^\.[a-zA-Z_$][a-zA-Z0-9_$]*$/ },
    { type: "operator", regex: /^(===|!==|==|!=|<=|>=|&&|\|\||[+\-*/%=<>!&|^~?:])$/ },
    { type: "punctuation", regex: /^([{}[\]();,.])$/ },
    { type: "function", regex: /^[a-zA-Z_$][a-zA-Z0-9_$]*$/ },
];

const Code3 = ({ text }: { text: string }) => {
    const nodes = useMemo(() => {
        const tokens: JSX.Element[] = [];
        let lastIndex = 0;

        const matches = Array.from(text.matchAll(MASTER_REGEX));

        matches.forEach((match, i) => {
            const part = match[0];
            const index = match.index!;

            if (index > lastIndex) {
                const space = text.slice(lastIndex, index);
                tokens.push(<span key={`s-${i}`} className={THEME.default}>{space}</span>);
            }

            const rule = RULES.find(r => r.regex.test(part));

            const className = rule ? THEME[rule.type] : THEME.default;

            tokens.push(
                <span key={`t-${i}`} className={className}>
                    {part}
                </span>
            );

            lastIndex = index + part.length;
        });

        if (lastIndex < text.length) {
            tokens.push(
                <span key="final" className={THEME.default}>
                    {text.slice(lastIndex)}
                </span>
            );
        }

        return tokens;
    }, [text]);

    return (
        <pre className="bg-[#1e2130] p-3 rounded-lg overflow-x-auto text-sm font-mono text-gray-300">
            <code className="whitespace-pre">
                {nodes}
            </code>
        </pre>
    );
};

export default memo(Code3);