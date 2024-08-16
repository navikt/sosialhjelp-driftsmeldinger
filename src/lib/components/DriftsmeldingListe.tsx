import {fetchDriftsmeldinger} from "@/lib/db/repos/messages/fetchDriftsmeldinger";
import {Subheading} from "@/lib/components/Subheading";
import {DriftsmeldingView} from "@/lib/components/DriftsmeldingView";

export const DriftsmeldingListe = async () => {
    const meldinger = await fetchDriftsmeldinger();

    return (
        <div className={"basis-1/2"}>
            <Subheading>Aktive meldinger</Subheading>
            <div className={"flex gap-4 flex-col"}>
                {meldinger.map((melding) => (
                    <div key={melding.id} className={"flex flex-col"}>
                        <DriftsmeldingView melding={melding} />
                    </div>
                ))}
            </div>
        </div>
    );
};
