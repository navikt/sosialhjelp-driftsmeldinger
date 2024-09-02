import {database} from "@/lib/db/database";
import {Audience, Driftsmelding} from "@/lib/api/types";
import {mapKeysToCamelCase} from "@/lib/db/mapKeysToCamelCase";
import {hasExpiredYet} from "@/lib/db/predicates/driftsmelding/hasExpiredYet";
import {hasBeenPublished} from "@/lib/db/predicates/driftsmelding/hasBeenPublished";
import {oldestCreationFirst} from "@/lib/db/orderings";
import {hasAudience} from "@/lib/db/predicates/driftsmelding/hasAudience";

export const fetchActiveDriftsmeldingerByAudience = async (audience: Audience): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding")
        .where(hasExpiredYet(false))
        .andWhere(hasBeenPublished(true))
        .andWhere(hasAudience(audience))
        .orderBy(...oldestCreationFirst);

    return rows.map(mapKeysToCamelCase);
};
