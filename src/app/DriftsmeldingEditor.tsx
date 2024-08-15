"use client";
import {Alert, Button, Checkbox, Select} from "@navikt/ds-react";
import {useState} from "react";
import MarkdownEditor from "@uiw/react-markdown-editor";
import cx from "classnames";
import {Severity} from "@/lib/types";
import MarkdownPreview from "@uiw/react-markdown-preview";

import {Subheading} from "@/app/Subheading";
import {createDriftsmelding} from "@/lib/db/repos/messages/createDriftsmelding";

const SeverityBackground = {
    info: "bg-[--a-surface-info-subtle] border-[--a-border-info]",
    success: "bg-[--a-surface-success-subtle] border-[--a-border-success]",
    error: "bg-[--a-surface-danger-subtle] border-[--a-border-danger]",
    warning: "bg-[--a-surface-warning-subtle] border-[--a-border-warning]",
};

export const DriftsmeldingEditor = () => {
    const [text, setText] = useState<string>("");
    const [severity, setSeverity] = useState<Severity>("warning");
    const [visible_in_soknad, setVisible_in_soknad] = useState<boolean>(false);
    const [visible_in_innsyn, setVisible_in_innsyn] = useState<boolean>(false);
    const [visible_in_modia, setVisible_in_modia] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    return (
        <div className={"flex-col flex grow"}>
            <Subheading>Opprett driftsmelding</Subheading>
            <div className={cx("p-4 flex gap-4 flex-col", SeverityBackground[severity])}>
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
                    <Checkbox onChange={({target: {checked}}) => setVisible_in_soknad(checked)}>Vis i søknad</Checkbox>
                    <Checkbox onChange={({target: {checked}}) => setVisible_in_innsyn(checked)}>Vis i innsyn</Checkbox>
                    <Checkbox onChange={({target: {checked}}) => setVisible_in_modia(checked)}>Vis i modia</Checkbox>
                </div>
                <div>
                    <h3>Forhåndsvisning</h3>
                    <Alert variant={severity}>
                        <MarkdownPreview className={"!bg-transparent"} source={text} />
                    </Alert>
                </div>
                <div>
                    <Button
                        onClick={async () => {
                            try {
                                await createDriftsmelding({
                                    severity,
                                    text,
                                    visible_in_soknad,
                                    visible_in_innsyn,
                                    visible_in_modia,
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
        </div>
    );
};
