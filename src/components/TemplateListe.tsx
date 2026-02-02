import {TemplateView} from "@/components/TemplateView";
import {Template} from "@/lib/api/types";
import {Button, VStack} from "@navikt/ds-react";
import {PlusIcon} from "@navikt/aksel-icons";
import {GrayBox} from "@/components/ui/GrayBox";

export const TemplateListe = ({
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
        <GrayBox>
            <VStack gap={"space-4"}>
                {templates.map((template) => (
                    <TemplateView
                        key={template.id}
                        template={template}
                        onEdit={() => onEdit(template.id)}
                        onSelect={() => onSelect(template.text)}
                    />
                ))}
                <Button onClick={onCreate} variant={"secondary"}>
                    <div className={"flex gap-2 items-center"}>
                        <PlusIcon /> Lag ny meldingsmal
                    </div>
                </Button>
            </VStack>
        </GrayBox>
    );
};
