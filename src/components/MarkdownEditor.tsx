"use client";
// MarkdownEditor.tsx

// This is the only place InitializedMDXEditor is imported directly.
import {forwardRef} from "react";
import dynamic from "next/dynamic";
import {MDXEditorMethods, MDXEditorProps} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";

const Editor = dynamic(() => import("./InitializedMDXEditor"), {
    // Make sure we turn SSR off
    ssr: false,
});

// This is what is imported by other components. Pre-initialized with plugins, and ready
// to accept other props, including a ref.
export const MarkdownEditor = forwardRef<MDXEditorMethods, MDXEditorProps>((props, ref) => (
    <Editor {...props} editorRef={ref} />
));

// TS complains without the following line
MarkdownEditor.displayName = "MarkdownEditor";
