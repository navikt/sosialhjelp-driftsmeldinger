import React, {forwardRef} from "react";
import {MDXEditorMethods, MDXEditorProps} from "@mdxeditor/editor";
import {Alert, AlertProps} from "@navikt/ds-react";
import {MarkdownEditor} from "@/components/MarkdownEditor";

type AlertEditorProps = {
    variant: AlertProps["variant"];
    markdown: string;
    onChange: (value: ((prevState: string) => string) | string) => void;
};

export const AlertEditor = forwardRef<MDXEditorMethods, AlertEditorProps>(({markdown, onChange, variant}, ref) => (
    <div className={"pt-16 relative"}>
        <Alert variant={variant}>
            <MarkdownEditor
                ref={ref}
                className={
                    "[&>.mdxeditor-toolbar]:absolute [&>.mdxeditor-toolbar]:left-0 [&>.mdxeditor-toolbar]:border-2 [&>.mdxeditor-toolbar]:border-[--a-border-subtle] w-full"
                }
                contentEditableClassName={"!w-[370px] !p-0 text-md"}
                markdown={markdown}
                onChange={onChange}
            />
        </Alert>
    </div>
));

AlertEditor.displayName = "AlertEditor";
