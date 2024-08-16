"use client";

import {Button} from "@navikt/ds-react";
import {deleteDriftsmeldingById} from "@/lib/db/repos/messages/deleteDriftsmeldingById";
import {Driftsmelding} from "@/lib/types/types";

export const SletteKnapp = ({meldingId}: {meldingId: Driftsmelding["id"]}) => {
    return (
        <Button
            variant={"danger"}
            onClick={async () => {
                await deleteDriftsmeldingById(meldingId);
                await location.reload();
            }}
        >
            Slett
        </Button>
    );
};
