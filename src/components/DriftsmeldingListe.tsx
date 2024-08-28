import {DriftsmeldingView} from "@/components/DriftsmeldingView";
import {fetchDriftsmeldinger} from "@/lib/db/repos/messages/fetchDriftsmeldinger";
import {Heading} from "@navikt/ds-react";
import {Driftsmelding} from "@/lib/api/types";

export const DriftsmeldingListe = async ({meldinger}: {meldinger: Driftsmelding[]}) => {
    return (
        <div className={"flex flex-col basis-1/2 w-full shrink-0 pb-4"}>
            <Heading size={"small"} level={"2"} spacing>
                Aktive meldinger
            </Heading>
            <div className={"space-y-4"}>
                {meldinger.length ? (
                    meldinger.map((melding) => <DriftsmeldingView key={melding.id} melding={melding} />)
                ) : (
                    <p>Ingen aktive meldinger</p>
                )}
            </div>
        </div>
    );
};
