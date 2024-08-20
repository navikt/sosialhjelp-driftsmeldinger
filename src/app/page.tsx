import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {DriftsmeldingCreate} from "@/app/DriftsmeldingCreate";

export default async function Home() {
    return (
        <main className="min-h-screen w-full p-24">
            <h1>🔥 Digisos driftsmeldinger</h1>

            <Suspense fallback={<p>Loading...</p>}>
                <div className={"flex w-full max-w-[1280px] gap-4"}>
                    <DriftsmeldingListe />
                    <DriftsmeldingCreate />
                </div>
            </Suspense>
        </main>
    );
}
