import {Driftsmelding} from "@/lib/api/types";
import {formatVisibilities} from "@/lib/formatVisibilities";
import {formatDate} from "@/lib/formatDate";

export const DriftsmeldingViewMetadata = ({melding}: {melding: Driftsmelding}) => (
    <div className={"grow space-y-1"}>
        <p>Meldingen vises i {formatVisibilities(melding)}</p>
        <div className={"grid grid-cols-3 w-full"}>
            <p>Opprettet: {formatDate(melding.createdAt)}</p>
            <p>Publisert: {melding.publishAt ? formatDate(melding.publishAt) : "umiddelbart"}</p>
            <p>Avpubliseres: {melding.expiresAt ? formatDate(melding.expiresAt) : "manuelt"}</p>
        </div>
    </div>
);
