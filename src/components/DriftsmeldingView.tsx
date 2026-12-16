import {Driftsmelding} from "@/lib/api/types";
import {Alert, Bleed, HStack} from "@navikt/ds-react";
import {SletteKnapp} from "@/components/ui/SletteKnapp";
import {DriftsmeldingViewMetadata} from "@/components/DriftsmeldingViewMetadata";
import Markdown from "markdown-to-jsx";
import {GrayBox} from "@/components/ui/GrayBox";

export const DriftsmeldingView = ({melding, onDelete}: {melding: Driftsmelding; onDelete?: () => void}) => (
    <GrayBox>
        <Bleed marginBlock={"space-4 space-0"} marginInline={"space-4"}>
            <Alert variant={melding.severity} className={"border-0! p-2! rounded-none! rounded-t-md!"}>
                <Markdown>{melding.text}</Markdown>
            </Alert>
        </Bleed>
        <HStack className={"pt-4"} gap={"space-4"} justify={"space-between"} align={"end"}>
            <DriftsmeldingViewMetadata melding={melding} />
            {onDelete && <SletteKnapp onClick={onDelete} />}
        </HStack>
    </GrayBox>
);
