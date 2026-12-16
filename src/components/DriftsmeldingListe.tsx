"use client";

import {DriftsmeldingView} from "@/components/DriftsmeldingView";
import {Driftsmelding} from "@/lib/api/types";
import {deleteDriftsmeldingById} from "@/lib/db/repos/messages/deleteDriftsmeldingById";
import {useState} from "react";
import {BodyShort, VStack} from "@navikt/ds-react";

export const DriftsmeldingListe = ({meldinger, isAdmin}: {meldinger: Driftsmelding[]; isAdmin: boolean}) => {
    const [meldingsliste, setMeldingsliste] = useState<Driftsmelding[]>(meldinger);

    const removeFromState = (meldingsId: number) => () => setMeldingsliste((l) => l.filter((m) => m.id !== meldingsId));
    const onDelete = (id: number) => () => deleteDriftsmeldingById(id).then(removeFromState(id));

    if (!meldingsliste.length) return <BodyShort>Ingen meldinger</BodyShort>;

    return (
        <VStack gap={"space-4"}>
            {meldingsliste.map((melding) => (
                <DriftsmeldingView
                    key={melding.id}
                    melding={melding}
                    onDelete={isAdmin ? onDelete(melding.id) : undefined}
                />
            ))}
        </VStack>
    );
};
