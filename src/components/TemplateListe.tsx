import {TemplateView} from "@/components/TemplateView";
import {Template} from "@/lib/api/types";
import {Button} from "@navikt/ds-react";
import {PlusIcon} from "@navikt/aksel-icons";

export const TemplateListe = async ({
    onSelect,
    onEdit,
    onCreate,
    templates,
}: {
    templates: Template[];
    onCreate: () => void;
    onEdit: (id: Template["id"]) => void;
    onSelect: (message: Template["text"]) => void;
}) => {
    return (
        <div className={"p-4 space-y-2 bg-[--driftsmeldinger-bakgrunn]"}>
            {templates.map((template) => (
                <TemplateView
                    key={template.id}
                    template={template}
                    onEdit={() => onEdit(template.id)}
                    onSelect={() => onSelect(template.text)}
                />
            ))}
            <Button onClick={onCreate}>
                <div className={"flex gap-2 items-center"}>
                    <PlusIcon /> Lag ny meldingsmal
                </div>
            </Button>
        </div>
    );
};
