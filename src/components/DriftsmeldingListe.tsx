import {fetchDriftsmeldinger} from "@/lib/db/repos/messages/fetchDriftsmeldinger";
import {Subheading} from "@/components/Subheading";
import {DriftsmeldingView} from "@/components/DriftsmeldingView";

export const DriftsmeldingListe = async () => {
    const meldinger = await fetchDriftsmeldinger();

    return (
        <div className={"flex flex-col basis-1/2 w-full shrink-0"}>
            <Subheading>Aktive meldinger</Subheading>
            <div className={"space-y-2"}>
                {meldinger.map((melding) => (
                    <DriftsmeldingView key={melding.id} melding={melding} />
                ))}
            </div>
        </div>
    );
};
