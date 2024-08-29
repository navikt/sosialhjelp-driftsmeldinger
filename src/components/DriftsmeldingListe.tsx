"use client";

import {DriftsmeldingView} from "@/components/DriftsmeldingView";
import {Heading} from "@navikt/ds-react";
import {Driftsmelding} from "@/lib/api/types";
import {deleteDriftsmeldingById} from "@/lib/db/repos/messages/deleteDriftsmeldingById";
import {useState} from "react";

export const DriftsmeldingListe = async ({meldinger}: {meldinger: Driftsmelding[]}) => {
    const [meldingsliste, setMeldingsliste] = useState<Driftsmelding[]>(meldinger);
    return (
        <div className={"space-y-4"}>
            {meldingsliste.length ? (
                meldingsliste.map((melding) => (
                    <DriftsmeldingView
                        key={melding.id}
                        melding={melding}
                        onDelete={() =>
                            deleteDriftsmeldingById(melding.id).then(() =>
                                setMeldingsliste((liste) => liste.filter(({id}) => id !== melding.id))
                            )
                        }
                    />
                ))
            ) : (
                <p>Ingen aktive meldinger</p>
            )}
        </div>
    );
};
