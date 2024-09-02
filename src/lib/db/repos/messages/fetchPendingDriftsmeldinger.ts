import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";
import {mapKeysToCamelCase} from "@/lib/db/mapKeysToCamelCase";
import {hasExpiredYet} from "@/lib/db/predicates/driftsmelding/hasExpiredYet";
import {hasBeenPublished} from "@/lib/db/predicates/driftsmelding/hasBeenPublished";

const oldestCreationFirst = ["created_at", "asc"] as const;

/** Fetch all driftsmeldinger held for publication. */
export const fetchPendingDriftsmeldinger = async (): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding")
        .where(hasExpiredYet(false))
        .andWhere(hasBeenPublished(false))
        .orderBy(...oldestCreationFirst);

    return rows.map(mapKeysToCamelCase);
};
