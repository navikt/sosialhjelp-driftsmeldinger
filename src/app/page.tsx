import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {Heading} from "@navikt/ds-react";
import {DriftsmeldingCreate} from "@/components/DriftsmeldingCreate";
import {fetchTemplates} from "@/lib/db/repos/templates/fetchTemplates";
import {fetchActiveDriftsmeldinger} from "@/lib/db/repos/messages/fetchActiveDriftsmeldinger";
import {fetchPendingDriftsmeldinger} from "@/lib/db/repos/messages/fetchPendingDriftsmeldinger";

export default async function Home() {
    const templates = await fetchTemplates();
    const meldinger = await fetchActiveDriftsmeldinger();
    const pendingMeldinger = await fetchPendingDriftsmeldinger();

    return (
        <div className="min-h-screen min-w-screen flex items-center justify-center">
            <main className="min-h-screen max-w-[1280px] w-full pt-8">
                <Heading size={"xlarge"} level={"1"} spacing>
                    🔥 Digisos driftsmeldinger
                </Heading>
                <Suspense fallback={<p>Loading...</p>}>
                    <div className={"flex flex-col basis-1/2 w-full shrink-0 pb-4"}>
                        <Heading size={"small"} level={"2"} spacing>
                            Fremtidige meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={pendingMeldinger} />
                    </div>
                    <div className={"flex flex-col basis-1/2 w-full shrink-0 pb-4"}>
                        <Heading size={"small"} level={"2"} spacing>
                            Aktive meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={meldinger} />
                    </div>
                </Suspense>
                <Suspense fallback={<p>Loading...</p>}>
                    <DriftsmeldingCreate templates={templates} />
                </Suspense>
            </main>
        </div>
    );
}
