import {SmallButton} from "@/components/ui/SmallButton";
import {ArrowRightIcon, PencilIcon} from "@navikt/aksel-icons";
import {useRef} from "react";
import {Template} from "@/lib/api/types";

export const TemplateView = ({
    template: {id, title},
    onEdit,
    onSelect,
}: {
    template: Template;
    onEdit: () => void;
    onSelect: () => void;
}) => {
    const ref = useRef<HTMLDialogElement>(null);

    return (
        <div className={"flex gap-2"}>
            <div className={"grow"}>{title}</div>
            <SmallButton onClick={onEdit}>
                <PencilIcon />
                Rediger
            </SmallButton>
            <SmallButton onClick={onSelect}>
                Bruk <ArrowRightIcon />
            </SmallButton>
        </div>
    );
};
