import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {Heading} from "@navikt/ds-react";
import {DriftsmeldingCreate} from "@/components/DriftsmeldingCreate";
import {fetchTemplates} from "@/lib/db/repos/templates/fetchTemplates";
import {fetchDriftsmeldinger} from "@/lib/db/repos/messages/fetchDriftsmeldinger";

export default async function Home() {
    const templates = await fetchTemplates();
    const meldinger = await fetchDriftsmeldinger();

    return (
        <div className="min-h-screen min-w-screen flex items-center justify-center">
            <main className="min-h-screen max-w-[1280px] w-full pt-8">
                <Heading size={"xlarge"} level={"1"} spacing>
                    🔥 Digisos driftsmeldinger
                </Heading>
                <Suspense fallback={<p>Loading...</p>}>
                    <DriftsmeldingListe meldinger={meldinger} />
                    <DriftsmeldingCreate templates={templates} />
                </Suspense>
            </main>
        </div>
    );
}
