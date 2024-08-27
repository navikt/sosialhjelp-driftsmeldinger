import {DriftsmeldingListe} from "@/components/DriftsmeldingListe";
import {Suspense} from "react";
import {DriftsmeldingCreate} from "@/app/DriftsmeldingCreate";

export default async function Home() {
    return (
        <div className="min-h-screen min-w-screen flex items-center justify-center">
            <main className="min-h-screen max-w-[1280px] w-full">
                <h1>🔥 Digisos driftsmeldinger</h1>

                <Suspense fallback={<p>Loading...</p>}>
                    <div className={"flex gap-4"}>
                        <DriftsmeldingListe />
                        <DriftsmeldingCreate />
                    </div>
                </Suspense>
            </main>
        </div>
    );
}
