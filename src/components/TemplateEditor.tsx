"use client";

import dynamic from "next/dynamic";
import {forwardRef, useEffect, useState} from "react";
import {Alert, Button, Heading, Label, Modal, TextField} from "@navikt/ds-react";
import {createTemplate} from "@/lib/db/repos/templates/createTemplate";
import {fetchTemplateById} from "@/lib/db/repos/templates/fetchTemplateById";
import {deleteTemplateById} from "@/lib/db/repos/templates/deleteTemplateById";
import {updateTemplateById} from "@/lib/db/repos/templates/updateTemplateById";
import "@uiw/react-markdown-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

type TemplateEditorProps = {
    templateId?: number;
};

const MarkdownEditor = dynamic(() => import("@uiw/react-markdown-editor").then((mod) => mod.default), {ssr: false});

export const TemplateEditor = forwardRef<HTMLDialogElement, TemplateEditorProps>(({templateId}, ref) => {
    const [text, setText] = useState<string>("");
    const [title, setTitle] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const heading = templateId ? "Rediger meldingsmal" : "Ny meldingsmal";

    useEffect(() => {
        if (!templateId) return;
        fetchTemplateById(templateId)
            .then(({text, title}) => {
                setText(text);
                setTitle(title);
                setError(null);
            })
            .catch((e) => setError(e?.message));
    }, [templateId]);

    const onSave = async () => {
        const data = {title, text};
        const result = templateId ? await updateTemplateById(templateId, data) : await createTemplate(data);

        if (result.status === "error") setError(result.message);
        else location.reload();
    };

    const onDelete = async () => {
        if (!templateId) {
            setError("Kan ikke slette mal uten id. Knappen burde ikke vært synlig");
            return;
        }

        try {
            await deleteTemplateById(templateId);
            location.reload();
        } catch (e: any) {
            setError(e?.message);
        }
    };

    const clear = () => {
        setText("");
        setTitle("");
    };

    return (
        <>
            <Modal ref={ref} aria-label={heading} className={"w-full"} onClose={clear}>
                <Modal.Header>
                    <Heading size={"medium"}>{heading}</Heading>
                </Modal.Header>
                <Modal.Body className={"space-y-4 "}>
                    {error && <Alert variant={"error"}>{error}</Alert>}
                    <TextField
                        label={"Tittel (For bruk i driftsmeldinger-app, kun synlig internt)"}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <div className={"space-y-2"}>
                        <Label htmlFor={"malText"}>Tekst (markdown-formattering kan benyttes)</Label>
                        <MarkdownEditor
                            id={"malText"}
                            height={"200px"}
                            value={text}
                            onChange={(value, _viewUpdate) => setText(value)}
                        />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant={"primary"} onClick={onSave}>
                        Lagre
                    </Button>
                    {templateId && (
                        <Button data-color="danger" variant={"primary"} onClick={onDelete}>
                            Slett mal
                        </Button>
                    )}
                </Modal.Footer>
            </Modal>
        </>
    );
});

// I don't know what this does, maybe this is the wrong value. But it keeps eslint happy.
TemplateEditor.displayName = "TemplateEditor";
