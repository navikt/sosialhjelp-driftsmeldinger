import {DriftsmeldingEditor} from "@/lib/components/DriftsmeldingEditor";
import {DriftsmeldingListe} from "@/lib/components/DriftsmeldingListe";
import {Suspense} from "react";

export default async function Home() {
    return (
        <main className="min-h-screen w-full p-24">
            <h1>Digisos driftsmeldinger</h1>
            <div className={"flex w-full gap-4"}>
                <Suspense fallback={<p>Loading...</p>}>
                    <DriftsmeldingListe />
                    <DriftsmeldingEditor />
                </Suspense>
            </div>
        </main>
    );
}
