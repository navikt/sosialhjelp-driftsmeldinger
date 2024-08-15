import { DriftsmeldingEditor } from "@/app/DriftsmeldingEditor";
import { DriftsmeldingListe } from "@/app/DriftsmeldingListe";

export default async function Home() {
  return (
    <main className="min-h-screen w-full p-24">
      <h1>Digisos driftsmeldinger</h1>
      <div className={"flex w-full gap-4"}>
        <DriftsmeldingListe />
        <DriftsmeldingEditor />
      </div>
    </main>
  );
}
