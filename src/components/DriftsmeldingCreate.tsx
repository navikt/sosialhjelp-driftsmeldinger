"use client";

import {Heading} from "@navikt/ds-react";
import {TemplateListe} from "@/components/TemplateListe";
import {DriftsmeldingEditor} from "@/components/DriftsmeldingEditor";
import {useRef, useState} from "react";
import {Template} from "@/lib/api/types";
import {TemplateEditor} from "@/components/TemplateEditor";

export const DriftsmeldingCreate = async ({templates}: {templates: Template[]}) => {
    const [templateMessage, setTemplateMessage] = useState<string | null>(null);
    const ref = useRef<HTMLDialogElement>(null);
    const [editTemplateId, setEditTemplateId] = useState<Template["id"] | undefined>(undefined);

    const editTemplate = (templateId?: Template["id"]) => {
        setEditTemplateId(templateId);
        ref.current?.showModal();
    };

    return (
        <div className={"flex gap-4 w-full [&>div]:basis-1/2"}>
            <div>
                <Heading size={"small"} level={"2"} spacing>
                    Maler
                </Heading>
                <TemplateListe
                    templates={templates}
                    onEdit={(templateId) => editTemplate(templateId)}
                    onCreate={() => editTemplate()}
                    onSelect={setTemplateMessage}
                />
                <TemplateEditor ref={ref} templateId={editTemplateId} />
            </div>
            <div>
                <Heading size={"small"} level={"2"} spacing>
                    {templateMessage ? "Driftsmelding fra mal" : "Ny driftsmelding"}
                </Heading>

                <DriftsmeldingEditor defaultText={templateMessage ?? undefined} />
            </div>
        </div>
    );
};
