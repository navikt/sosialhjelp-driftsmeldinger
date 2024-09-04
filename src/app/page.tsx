import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {Heading, Page} from "@navikt/ds-react";
import {DriftsmeldingCreate} from "@/components/DriftsmeldingCreate";
import {fetchTemplates} from "@/lib/db/repos/templates/fetchTemplates";
import {fetchActiveDriftsmeldinger} from "@/lib/db/repos/messages/fetchActiveDriftsmeldinger";
import {fetchPendingDriftsmeldinger} from "@/lib/db/repos/messages/fetchPendingDriftsmeldinger";
import {getToken} from "@navikt/oasis";
import {headers} from "next/headers";
import {jwtDecode} from "jwt-decode";

const DIGISOS_DRIFTSMELDINGER_GROUP = "47d0e2d1-3c77-4901-8122-56d0c896c425";
//
// const fakeToken = async () => {
//     try {
//         const res = await fetch("https://fakedings.intern.dev.nav.no/fake/custom", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/x-www-form-urlencoded",
//             },
//             body: new URLSearchParams({
//                 groups: DIGISOS_DRIFTSMELDINGER_GROUP,
//             }),
//         });
//         return res.text();
//     } catch (e) {
//         return "";
//     }
// };

export default async function Home() {
    const templates = await fetchTemplates();
    const meldinger = await fetchActiveDriftsmeldinger();
    const pendingMeldinger = await fetchPendingDriftsmeldinger();
    //const token = jwtDecode(await fakeToken());

    // console.log(token);
    //
    const token = getToken(headers());
    const decoded = token ? jwtDecode(token) : null;

    return (
        <Page>
            <header className={"max-w-7xl mx-auto py-8"}>
                <Heading size={"xlarge"} level={"1"} spacing>
                    🔥 Digisos driftsmeldinger
                </Heading>
            </header>
            <main className={"max-w-7xl mx-auto"}>
                <pre>token: {JSON.stringify(token, null, 2)}</pre>
                <pre>token: {JSON.stringify(decoded, null, 2)}</pre>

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
        </Page>
    );
}
