import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";
import {mapKeysToCamelCase} from "@/lib/db/mapKeysToCamelCase";

export const fetchActiveDriftsmeldinger = async (): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding")
        .where((builder) => {
            builder.whereNull("expires_at").orWhere("expires_at", ">", database.fn.now());
        })
        .andWhere((builder) => {
            builder.whereNull("publish_at").orWhere("publish_at", "<=", database.fn.now());
        })
        .orderBy("created_at", "asc");

    return rows.map(mapKeysToCamelCase);
};
