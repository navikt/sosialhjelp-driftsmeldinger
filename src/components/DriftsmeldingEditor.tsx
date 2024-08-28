"use client";
import {Alert, Button, Checkbox} from "@navikt/ds-react";
import {useEffect, useState} from "react";
import cx from "classnames";
import {Severity} from "@/lib/api/types";
import MarkdownPreview from "@uiw/react-markdown-preview";

import dynamic from "next/dynamic";
import {createDriftsmelding} from "@/lib/db/repos/messages/createDriftsmelding";

const MarkdownEditor = dynamic(() => import("@uiw/react-markdown-editor").then((mod) => mod.default), {ssr: false});

export const DriftsmeldingEditor = ({defaultText}: {defaultText?: string}) => {
    const [text, setText] = useState<string>("");
    const [severity, setSeverity] = useState<Severity>("warning");
    const [visibleInSoknad, setVisibleInSoknad] = useState<boolean>(false);
    const [visibleInInnsyn, setVisibleInInnsyn] = useState<boolean>(false);
    const [visibleInModia, setVisibleInModia] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => setText(defaultText ?? ""), [defaultText]);

    return (
        <>
            <div className={"p-4 space-y-2 bg-[--driftsmeldinger-bakgrunn]"}>
                {error && (
                    <Alert variant="error" title="Feil">
                        <code>{error}</code>
                    </Alert>
                )}
                <div className={"flex w-full gap-2 items-center justify-between"}>
                    <div className={"basis-[4em] grow-0 shrink-0"}>Kategori:</div>
                    {["info", "success", "error", "warning"].map((sev) => (
                        <div
                            key={sev}
                            onClick={() => setSeverity(sev as Severity)}
                            className={cx("border-2 cursor-pointer rounded-md", {
                                "border-black": sev == severity,
                            })}
                        >
                            <Alert size="small" variant={sev as Severity}>
                                <span className={cx("font-mono text-sm", {"font-bold": sev == severity})}>{sev}</span>
                            </Alert>
                        </div>
                    ))}
                </div>
                <div className={"flex gap-4 items-center"}>
                    <div className={"basis-[4em] grow-0 shrink-0"}>Vis i:</div>
                    <Checkbox onChange={({target: {checked}}) => setVisibleInSoknad(checked)}>Søknad</Checkbox>
                    <Checkbox onChange={({target: {checked}}) => setVisibleInInnsyn(checked)}>Innsyn</Checkbox>
                    <Checkbox onChange={({target: {checked}}) => setVisibleInModia(checked)}>Modia</Checkbox>
                </div>
                <MarkdownEditor height={"200px"} value={text} onChange={(value, viewUpdate) => setText(value)} />

                <div className={"pb-4"}>
                    <h3 className={"pb-2"}>Forhåndsvisning</h3>
                    <Alert variant={severity}>
                        <MarkdownPreview className={"!bg-transparent"} source={text} />
                    </Alert>
                </div>

                <Button
                    onClick={async () => {
                        try {
                            await createDriftsmelding({
                                text,
                                severity,
                                expiresAt: null,
                                visibleInModia,
                                visibleInInnsyn,
                                visibleInSoknad,
                            });
                            location.reload();
                        } catch (e: any) {
                            setError(e.message);
                        }
                    }}
                >
                    Publiser
                </Button>
            </div>
        </>
    );
};
