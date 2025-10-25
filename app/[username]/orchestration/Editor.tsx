// components/CustomEditor.tsx

import React from "react";
import Editor, { OnMount } from "@monaco-editor/react";
import * as monacoEditor from "monaco-editor";

interface CustomEditorProps {
  code: string | undefined;
  handleChange: (value: string | undefined) => void;
  color: string;
}

const CustomEditor: React.FC<CustomEditorProps> = ({ code, handleChange, color }) => {
  const handleEditorDidMount: OnMount = (
    _: monacoEditor.editor.IStandaloneCodeEditor,
    monaco: typeof monacoEditor
  ) => {
    monaco.editor.defineTheme("my-custom-theme", {
      base: "vs-dark", // or "vs" for light theme
      inherit: true,
      rules: [],
      colors: {
        "editor.background": color, // Custom background color
        // You can add more color overrides here
      },
    });

    monaco.editor.setTheme("my-custom-theme");
  };

  return (
    <Editor
      height="100%"
      defaultLanguage="javascript"
      theme="my-custom-theme"
      value={code}
      onChange={handleChange}
      onMount={handleEditorDidMount}
      options={{
        readOnly: true,
        renderValidationDecorations: 'off',
        minimap: { enabled: false }, // optional
        //lineNumbers: 'off', // optional
        // glyphMargin: false, // optional
        // folding: false, // optional
        // lineDecorationsWidth: 0, // optional
        // lineNumbersMinChars: 0, // optional
      }}
    />
  );
};

export default CustomEditor;
