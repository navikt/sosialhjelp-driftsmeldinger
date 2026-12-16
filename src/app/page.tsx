import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {Heading, VStack} from "@navikt/ds-react";
import {fetchActiveDriftsmeldinger} from "@/lib/db/repos/messages/fetchActiveDriftsmeldinger";
import {fetchPendingDriftsmeldinger} from "@/lib/db/repos/messages/fetchPendingDriftsmeldinger";
import {getSessionLevel} from "@/lib/auth";
import {RequireAdmin} from "@/components/RequireAdmin";
import {fetchTemplates} from "@/lib/db/repos/templates/fetchTemplates";
import {DriftsmeldingCreate} from "@/components/DriftsmeldingCreate";

export const dynamic = "force-dynamic";

export default async function Home() {
    const authStatus = await getSessionLevel();
    const [templates, meldinger, pendingMeldinger] = await Promise.all([
        authStatus === "admin" ? fetchTemplates() : [],
        fetchActiveDriftsmeldinger(),
        fetchPendingDriftsmeldinger(),
    ]);

    return (
        <VStack gap="space-40">
            <Suspense fallback={<p>Loading...</p>}>
                <VStack gap="space-20">
                    <VStack>
                        <Heading size={"small"} level={"2"} spacing>
                            Fremtidige meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={pendingMeldinger} isAdmin={authStatus === "admin"} />
                    </VStack>
                    <VStack>
                        <Heading size={"small"} level={"2"} spacing>
                            Aktive meldinger
                        </Heading>
                        <DriftsmeldingListe meldinger={meldinger} isAdmin={authStatus === "admin"} />
                    </VStack>
                </VStack>
            </Suspense>
            <RequireAdmin authStatus={authStatus}>
                <Suspense fallback={<p>Loading...</p>}>
                    <DriftsmeldingCreate templates={templates} />
                </Suspense>
            </RequireAdmin>
        </VStack>
    );
}
