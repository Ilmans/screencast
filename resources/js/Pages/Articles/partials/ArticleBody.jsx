import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import theme from "react-syntax-highlighter/dist/esm/styles/prism/vsc-dark-plus";
import tsx from "react-syntax-highlighter/dist/cjs/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/cjs/languages/prism/typescript";
import scss from "react-syntax-highlighter/dist/cjs/languages/prism/scss";
import bash from "react-syntax-highlighter/dist/cjs/languages/prism/bash";
import markdown from "react-syntax-highlighter/dist/cjs/languages/prism/markdown";
import json from "react-syntax-highlighter/dist/cjs/languages/prism/json";
import php from "react-syntax-highlighter/dist/cjs/languages/prism/php";
import javascript from "react-syntax-highlighter/dist/cjs/languages/prism/javascript";
import html from "react-syntax-highlighter/dist/cjs/languages/prism/markup";
import css from "react-syntax-highlighter/dist/cjs/languages/prism/css";
import python from "react-syntax-highlighter/dist/cjs/languages/prism/python";
import sql from "react-syntax-highlighter/dist/cjs/languages/prism/sql";
import java from "react-syntax-highlighter/dist/cjs/languages/prism/java";
import go from "react-syntax-highlighter/dist/cjs/languages/prism/go";
import rust from "react-syntax-highlighter/dist/cjs/languages/prism/rust";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { IconCheck, IconClipboard } from "@tabler/icons-react";

const languages = {
    tsx,
    typescript,
    scss,
    bash,
    markdown,
    json,
    php,
    javascript,
    html,
    css,
    python,
    sql,
    java,
    go,
    rust,
};

Object.entries(languages).forEach(([name, language]) => {
    SyntaxHighlighter.registerLanguage(name, language.default ?? language);
});

const supportedLanguages = new Set(Object.keys(languages));

function ArticleBody({
    markdown: content,
    className = "space-y-8 text-lg font-syne text-foreground",
}) {
    const [copiedCode, setCopiedCode] = useState(null);

    useEffect(() => {
        if (!copiedCode) {
            return undefined;
        }

        const timeout = window.setTimeout(() => setCopiedCode(null), 1800);
        return () => window.clearTimeout(timeout);
    }, [copiedCode]);

    return (
        <div className={`markdown ${className}`}>
            <ReactMarkdown
                components={{
                    a({ children, ...props }) {
                        return (
                            <a
                                className="text-primary underline-offset-4 hover:underline"
                                {...props}
                            >
                                {children}
                            </a>
                        );
                    },
                    ul({ children, ...props }) {
                        return (
                            <ul
                                className="list-disc space-y-2 pl-6"
                                {...props}
                            >
                                {children}
                            </ul>
                        );
                    },
                    ol({ children, ...props }) {
                        return (
                            <ol
                                className="list-decimal space-y-2 pl-6"
                                {...props}
                            >
                                {children}
                            </ol>
                        );
                    },
                    pre({ children }) {
                        if (
                            React.isValidElement(children) &&
                            children.type === "div"
                        ) {
                            return children;
                        }

                        return (
                            <pre className="my-4 overflow-x-auto rounded-lg border border-border bg-black/40 p-4 text-sm leading-6">
                                {children}
                            </pre>
                        );
                    },
                    code({ inline, className: codeClassName, children, ...props }) {
                        const text = String(children).replace(/\n$/, "");
                        const language = /language-(\w+)/.exec(
                            codeClassName || ""
                        )?.[1]?.toLowerCase();

                        if (
                            !inline &&
                            language &&
                            supportedLanguages.has(language)
                        ) {
                            const isCopied = copiedCode === text;

                            return (
                                <div className="my-4 overflow-hidden rounded-lg border border-border bg-black/40">
                                    <div className="flex items-center justify-between border-b border-border bg-muted/70 px-4 py-2 text-xs text-muted-foreground">
                                        <span className="font-mono uppercase">
                                            {language}
                                        </span>
                                        <CopyToClipboard
                                            text={text}
                                            onCopy={() => setCopiedCode(text)}
                                        >
                                            <button
                                                type="button"
                                                aria-label={
                                                    isCopied
                                                        ? "Kode disalin"
                                                        : "Salin kode"
                                                }
                                                className="inline-flex items-center gap-1.5 rounded px-2 py-1 transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            >
                                                {isCopied ? (
                                                    <>
                                                        <IconCheck
                                                            aria-hidden="true"
                                                            size={15}
                                                        />
                                                        Disalin
                                                    </>
                                                ) : (
                                                    <>
                                                        <IconClipboard
                                                            aria-hidden="true"
                                                            size={15}
                                                        />
                                                        Salin
                                                    </>
                                                )}
                                            </button>
                                        </CopyToClipboard>
                                    </div>
                                    <SyntaxHighlighter
                                        style={theme}
                                        PreTag="div"
                                        showLineNumbers
                                        useInlineStyles
                                        language={language}
                                        customStyle={{
                                            background: "transparent",
                                            fontSize: "0.8125rem",
                                            lineHeight: "1.65",
                                            margin: 0,
                                            overflowX: "auto",
                                            padding: "1rem",
                                        }}
                                        children={text}
                                        {...props}
                                    />
                                </div>
                            );
                        }

                        return (
                            <code
                                className={`rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground ${codeClassName || ""}`}
                                {...props}
                            >
                                {children}
                            </code>
                        );
                    },
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}

export default ArticleBody;
