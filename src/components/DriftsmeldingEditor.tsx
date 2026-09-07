"use client";
import {Alert, Button, Checkbox, HStack, Label, VStack} from "@navikt/ds-react";
import React, {useEffect, useState} from "react";
import {Driftsmelding, NewEntry, Severity} from "@/lib/api/types";
import {createDriftsmelding} from "@/lib/db/repos/messages/createDriftsmelding";
import {PublishDatepicker} from "@/components/ui/PublishDatepicker";
import {MDXEditorMethods} from "@mdxeditor/editor";
import {AlertEditor} from "@/components/AlertEditor";
import {VariantSelector} from "@/components/VariantSelector";
import {GrayBox} from "@/components/ui/GrayBox";

export const DriftsmeldingEditor = ({defaultText}: {defaultText?: string}) => {
    const editorRef = React.createRef<MDXEditorMethods>();
    const [text, setText] = useState<string>("");
    const [severity, setSeverity] = useState<Severity>("warning");
    const [visibleInSoknad, setVisibleInSoknad] = useState<boolean>(false);
    const [visibleInInnsyn, setVisibleInInnsyn] = useState<boolean>(false);
    const [visibleInModia, setVisibleInModia] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [publishAt, setPublishAt] = useState<Date | null>(null);
    const [expiresAt, setExpiresAt] = useState<Date | null>(null);

    useEffect(() => {
        // TODO: synkroniserer det ukontrollerte MDX-editor-widgetet med defaultText etter mount
        // (f.eks. ved malvalg). Widgetet reagerer ikke selv på prop-endringer, derav imperativt kall.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setText(defaultText ?? "");
        editorRef.current?.setMarkdown(defaultText ?? "");
        // Vi vil ikke at denne skal trigge dersom editorRef.current endrer seg,
        // så vi overstyrer advarselen.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultText]);

    const create = async () => {
        const driftsmelding: NewEntry<Driftsmelding> = {
            text,
            severity,
            expiresAt,
            publishAt,
            visibleInModia,
            visibleInInnsyn,
            visibleInSoknad,
        };

        const result = await createDriftsmelding(driftsmelding);

        if (result.status === "error") {
            setError(result.message);
        } else {
            location.reload();
        }
    };

    return (
        <GrayBox>
            <VStack gap={"space-8"}>
                {error && (
                    <Alert variant="error" title="Feil">
                        <code>{error}</code>
                    </Alert>
                )}

                <AlertEditor ref={editorRef} variant={severity} markdown={text} onChange={setText} />
                <VariantSelector variant={severity} setVariant={setSeverity} />
                <HStack align={"center"}>
                    <Label className={"w-24"}>Vis i:</Label>
                    <HStack gap={"space-8"}>
                        <Checkbox onChange={({target: {checked}}) => setVisibleInSoknad(checked)}>Søknad</Checkbox>
                        <Checkbox onChange={({target: {checked}}) => setVisibleInInnsyn(checked)}>Innsyn</Checkbox>
                        <Checkbox onChange={({target: {checked}}) => setVisibleInModia(checked)}>Modia</Checkbox>
                    </HStack>
                </HStack>
                <PublishDatepicker legend={"Tidsinnstilt publisering"} onDateChange={setPublishAt} />
                <PublishDatepicker legend={"Tidsinnstilt avpublisering"} onDateChange={setExpiresAt} />
                <div className={"ml-auto"}>
                    <Button onClick={create}>Lagre</Button>
                </div>
            </VStack>
        </GrayBox>
    );
};
