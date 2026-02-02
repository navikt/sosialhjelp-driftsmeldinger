import React, {forwardRef} from "react";
import {MDXEditorMethods} from "@mdxeditor/editor";
import {Alert, AlertProps} from "@navikt/ds-react";
import {MarkdownEditor} from "@/components/MarkdownEditor";

type AlertEditorProps = {
    variant: AlertProps["variant"];
    markdown: string;
    onChange: React.Dispatch<React.SetStateAction<string>>;
};

export const AlertEditor = forwardRef<MDXEditorMethods, AlertEditorProps>(({markdown, onChange, variant}, ref) => (
    <div className={"pt-14 relative"}>
        <Alert variant={variant}>
            <MarkdownEditor
                ref={ref}
                className={
                    "[&>.mdxeditor-toolbar]:absolute [&>.mdxeditor-toolbar]:left-0 [&>.mdxeditor-toolbar]:border-2 [&>.mdxeditor-toolbar]:border-(--ax-border-neutral-subtle) w-full"
                }
                contentEditableClassName={"w-[370px]! p-0!"}
                markdown={markdown}
                onChange={onChange}
            />
        </Alert>
    </div>
));

AlertEditor.displayName = "AlertEditor";
