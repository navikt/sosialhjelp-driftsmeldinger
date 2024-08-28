import {Driftsmelding} from "@/lib/api/types";
import {format} from "date-fns";
import {nb} from "date-fns/locale";

export const DriftsmeldingViewMetadata = ({melding}: {melding: Driftsmelding}) => (
    <div>
        <p>Opprettet: {format(melding.createdAt, "dd. MMMM yyyy HH:MM", {locale: nb})}</p>
        <p>{melding.visibleInSoknad && "Meldingen vises i søknad"}</p>
        <p>{melding.visibleInInnsyn && "Meldingen vises i innsyn"}</p>
        <p>{melding.visibleInModia && "Meldingen vises i modia"}</p>
    </div>
);
