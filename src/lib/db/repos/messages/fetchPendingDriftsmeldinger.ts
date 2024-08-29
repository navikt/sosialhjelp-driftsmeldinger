import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";
import {driftsmeldingCamelCaseMapper} from "@/lib/db/mappers/driftsmeldingCamelCaseMapper";
import {isExpired} from "@/lib/db/predicates/driftsmelding/isExpired";
import {hasBeenPublished} from "@/lib/db/predicates/driftsmelding/hasBeenPublished";

const oldestCreationFirst = ["created_at", "asc"] as const;

export const fetchPendingDriftsmeldinger = async (): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding")
        .where(isExpired(false))
        .andWhere(hasBeenPublished(false))
        .orderBy(...oldestCreationFirst);

    return rows.map(driftsmeldingCamelCaseMapper);
};
