import MarkdownPreview from "@uiw/react-markdown-preview";
import {Driftsmelding} from "@/lib/api/types";
import {Alert} from "@navikt/ds-react";
import cx from "classnames";
import {SletteKnapp} from "@/components/ui/SletteKnapp";
import {DriftsmeldingViewMetadata} from "@/components/DriftsmeldingViewMetadata";

export const DriftsmeldingView = ({
    melding,
    className,
    onDelete,
}: {
    melding: Driftsmelding;
    className?: string;
    onDelete: () => void;
}) => (
    <div className={"bg-[--driftsmeldinger-bakgrunn] rounded-md"}>
        <Alert variant={melding.severity!} className={"!border-0 !p-2 !rounded-none"}>
            <div>
                <MarkdownPreview className={"!bg-transparent"} source={melding.text} />
            </div>
        </Alert>
        <div className={cx(className, "flex p-2 justify-between gap-4 items-center")}>
            <DriftsmeldingViewMetadata melding={melding} />
            <SletteKnapp onClick={onDelete} />
        </div>
    </div>
);
