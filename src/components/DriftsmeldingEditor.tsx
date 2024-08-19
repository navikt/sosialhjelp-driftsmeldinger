"use client";
import {Alert, Button, Checkbox, Select} from "@navikt/ds-react";
import {useState} from "react";
import cx from "classnames";
import {Severity} from "@/lib/types/types";
import MarkdownPreview from "@uiw/react-markdown-preview";

import {Subheading} from "@/components/Subheading";
import {createDriftsmelding} from "@/lib/db/repos/messages/createDriftsmelding";
import dynamic from "next/dynamic";

const MarkdownEditor = dynamic(() => import("@uiw/react-markdown-editor").then((mod) => mod.default), {ssr: false});

const SeverityBackground = {
    info: "bg-[--a-surface-info-subtle] border-[--a-border-info]",
    success: "bg-[--a-surface-success-subtle] border-[--a-border-success]",
    error: "bg-[--a-surface-danger-subtle] border-[--a-border-danger]",
    warning: "bg-[--a-surface-warning-subtle] border-[--a-border-warning]",
};

export const DriftsmeldingEditor = () => {
    const [text, setText] = useState<string>("");
    const [severity, setSeverity] = useState<Severity>("warning");
    const [visibleInSoknad, setVisibleInSoknad] = useState<boolean>(false);
    const [visibleInInnsyn, setVisibleInInnsyn] = useState<boolean>(false);
    const [visibleInModia, setVisibleInModia] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    return (
        <div className={"flex-col w-full "}>
            <Subheading>Opprett driftsmelding</Subheading>
            <div className={cx("p-4 space-y-2", SeverityBackground[severity])}>
                {error && (
                    <Alert variant="error" title="Feil">
                        <code>{error}</code>
                    </Alert>
                )}
                <Select
                    label={"Kategori"}
                    defaultValue={severity}
                    onChange={({target}) => setSeverity(target.value as Severity)}
                >
                    <option value={"info"}>Info</option>
                    <option value={"success"}>Success</option>
                    <option value={"error"}>Error</option>
                    <option value={"warning"}>Warning</option>
                </Select>
                <MarkdownEditor height={"200px"} value={text} onChange={setText} />
                <div className={"flex gap-4"}>
                    <Checkbox onChange={({target: {checked}}) => setVisibleInSoknad(checked)}>Vis i søknad</Checkbox>
                    <Checkbox onChange={({target: {checked}}) => setVisibleInInnsyn(checked)}>Vis i innsyn</Checkbox>
                    <Checkbox onChange={({target: {checked}}) => setVisibleInModia(checked)}>Vis i modia</Checkbox>
                </div>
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
                                severity,
                                text,
                                visibleInSoknad,
                                visibleInInnsyn,
                                visibleInModia,
                            });
                            location.reload();
                        } catch (e: any) {
                            setError(e.message);
                        }
                    }}
                >
                    Del
                </Button>
            </div>
        </div>
    );
};
