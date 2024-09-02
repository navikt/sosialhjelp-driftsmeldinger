"use client";
// InitializedMDXEditor.tsx
import type {ForwardedRef} from "react";
import {
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    thematicBreakPlugin,
    markdownShortcutPlugin,
    MDXEditor,
    type MDXEditorMethods,
    type MDXEditorProps,
    toolbarPlugin,
    UndoRedo,
    BlockTypeSelect,
    BoldItalicUnderlineToggles,
    CreateLink,
} from "@mdxeditor/editor";

// Only import this to the next file
export default function InitializedMDXEditor({
    editorRef,
    ...props
}: {editorRef: ForwardedRef<MDXEditorMethods> | null} & MDXEditorProps) {
    return (
        <MDXEditor
            placeholder="Skriv innhold her..."
            plugins={[
                // Example Plugin Usage
                headingsPlugin(),
                listsPlugin(),
                quotePlugin(),
                thematicBreakPlugin(),
                markdownShortcutPlugin(),
                toolbarPlugin({
                    toolbarContents: () => (
                        <>
                            <BlockTypeSelect />
                            <BoldItalicUnderlineToggles />
                            <CreateLink />
                            <UndoRedo />
                        </>
                    ),
                }),
            ]}
            {...props}
            ref={editorRef}
        />
    );
}
