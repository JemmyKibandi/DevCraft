"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), { ssr: false });

const LANGUAGE_EXTENSIONS: Record<string, () => Promise<{ javascript: () => import("@codemirror/state").Extension }>> = {
  javascript: () => import("@codemirror/lang-javascript").then((m) => ({ javascript: () => m.javascript({ jsx: false }) })),
  typescript: () => import("@codemirror/lang-javascript").then((m) => ({ javascript: () => m.javascript({ typescript: true }) })),
  python: () => import("@codemirror/lang-python").then((m) => ({ javascript: () => m.python() })),
  java: () => import("@codemirror/lang-java").then((m) => ({ javascript: () => m.java() })),
  go: () => import("@codemirror/lang-go").then((m) => ({ javascript: () => m.go() })),
  rust: () => import("@codemirror/lang-rust").then((m) => ({ javascript: () => m.rust() })),
  php: () => import("@codemirror/lang-php").then((m) => ({ javascript: () => m.php() })),
};

const PLACEHOLDERS: Record<string, string> = {
  javascript: "// Write your JavaScript solution here\n",
  typescript: "// Write your TypeScript solution here\n",
  python: "# Write your Python solution here\n",
  java: "// Write your Java solution here\nclass Solution {\n    \n}\n",
  go: "// Write your Go solution here\npackage main\n\n",
  rust: "// Write your Rust solution here\n",
  php: "<?php\n// Write your PHP solution here\n",
  csharp: "// Write your C# solution here\n",
};

interface CodeEditorProps {
  language: string;
  value: string;
  onChange: (value: string) => void;
}

export function CodeEditor({ language, value, onChange }: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const placeholder = PLACEHOLDERS[language] ?? `// Write your ${language} solution here\n`;

  return (
    <div ref={containerRef} className="border border-[#3A3632] overflow-hidden">
      <CodeMirror
        value={value || placeholder}
        onChange={onChange}
        theme="dark"
        height="340px"
        style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: "13px",
          backgroundColor: "#0D0C0A",
        }}
        extensions={[]}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          foldGutter: false,
          dropCursor: false,
          allowMultipleSelections: false,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          highlightSelectionMatches: false,
          tabSize: 2,
        }}
      />
    </div>
  );
}
