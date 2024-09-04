import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {Heading, Page, VStack} from "@navikt/ds-react";
import {fetchActiveDriftsmeldinger} from "@/lib/db/repos/messages/fetchActiveDriftsmeldinger";
import {fetchPendingDriftsmeldinger} from "@/lib/db/repos/messages/fetchPendingDriftsmeldinger";
import {getAuthStatus, LoginStatus} from "@/lib/auth";
import {RequireAdmin} from "@/components/RequireAdmin";
import {fetchTemplates} from "@/lib/db/repos/templates/fetchTemplates";
import {DriftsmeldingCreate} from "@/components/DriftsmeldingCreate";

export default async function Home() {
    const templates = await fetchTemplates();
    const meldinger = await fetchActiveDriftsmeldinger();
    const pendingMeldinger = await fetchPendingDriftsmeldinger();
    const authStatus: LoginStatus = process.env.NEXT_PUBLIC_DISABLE_AUTH === "true" ? "admin" : await getAuthStatus();

    return (
        <Page className={"p-4 lg:p-8"}>
            <header className={"max-w-7xl mx-auto"}>
                <Heading size={"xlarge"} level={"1"} spacing>
                    🔥 Digisos driftsmeldinger
                </Heading>
            </header>
            <main className={"max-w-7xl mx-auto"}>
                <Suspense fallback={<p>Loading...</p>}>
                    <VStack paddingBlock={"4"}>
                        <Heading size={"small"} level={"2"} spacing>
                            Fremtidige meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={pendingMeldinger} />
                    </VStack>
                    <VStack paddingBlock={"4"}>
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
