import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {BodyShort, Heading, HStack, Page, VStack} from "@navikt/ds-react";
import {fetchActiveDriftsmeldinger} from "@/lib/db/repos/messages/fetchActiveDriftsmeldinger";
import {fetchPendingDriftsmeldinger} from "@/lib/db/repos/messages/fetchPendingDriftsmeldinger";
import {getSessionLevel} from "@/lib/auth";
import {RequireAdmin} from "@/components/RequireAdmin";
import {fetchTemplates} from "@/lib/db/repos/templates/fetchTemplates";
import {DriftsmeldingCreate} from "@/components/DriftsmeldingCreate";

export default async function Home() {
    const templates = await fetchTemplates();
    const meldinger = await fetchActiveDriftsmeldinger();
    const pendingMeldinger = await fetchPendingDriftsmeldinger();
    const authStatus = await getSessionLevel();
    const environment = process.env.NEXT_PUBLIC_DIGISOS_ENV
        ? `Miljø: ${process.env.NEXT_PUBLIC_DIGISOS_ENV}`
        : "(kjører ikke i digisos-miljø)";

    return (
        <Page className={"p-4 ax-lg:p-8"}>
            <header className={"max-w-7xl mx-auto"}>
                <HStack gap="space-2">
                    <div aria-label={""} className={"text-[63px]"}>
                        🔥
                    </div>
                    <div>
                        <Heading size={"xlarge"} level={"1"}>
                            Digisos driftsmeldinger
                        </Heading>
                        <BodyShort spacing className={"pl-1"}>
                            {environment}
                        </BodyShort>
                    </div>
                </HStack>
            </header>
            <main className={"max-w-7xl mx-auto"}>
                <Suspense fallback={<p>Loading...</p>}>
                    <VStack paddingBlock={"space-4"}>
                        <Heading size={"small"} level={"2"} spacing>
                            Fremtidige meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={pendingMeldinger} />
                    </VStack>
                    <VStack paddingBlock={"space-4"}>
                        <Heading size={"small"} level={"2"} spacing>
                            Aktive meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={meldinger} />
                    </VStack>
                </Suspense>
                <RequireAdmin authStatus={authStatus}>
                    <Suspense fallback={<p>Loading...</p>}>
                        <DriftsmeldingCreate templates={templates} />
                    </Suspense>
                </RequireAdmin>
            </main>
        </Page>
    );
}
