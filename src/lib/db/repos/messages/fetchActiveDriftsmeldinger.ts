import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";
import {mapKeysToCamelCase} from "@/lib/db/mapKeysToCamelCase";
import {hasExpiredYet} from "@/lib/db/predicates/driftsmelding/hasExpiredYet";
import {hasBeenPublished} from "@/lib/db/predicates/driftsmelding/hasBeenPublished";
import {oldestCreationFirst} from "@/lib/db/orderings";

export const fetchActiveDriftsmeldinger = async (): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding")
        .where(hasExpiredYet(false))
        .andWhere(hasBeenPublished(true))
        .orderBy(...oldestCreationFirst);

    return rows.map(mapKeysToCamelCase);
};
