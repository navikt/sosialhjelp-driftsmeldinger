import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";

export const fetchActiveDriftsmeldinger = async (): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding")
        .where((builder) => {
            builder.whereNull("expires_at").orWhere("expires_at", ">", database.fn.now());
        })
        .andWhere((builder) => {
            builder.whereNull("publish_at").orWhere("publish_at", "<=", database.fn.now());
        })
        .orderBy("created_at", "asc");

    return rows.map(
        ({
            created_at,
            expires_at,
            publish_at,
            id,
            severity,
            text,
            visible_in_innsyn,
            visible_in_modia,
            visible_in_soknad,
        }) => ({
            id,
            text,
            severity,
            expiresAt: expires_at,
            publishAt: publish_at,
            createdAt: created_at,
            visibleInInnsyn: visible_in_innsyn,
            visibleInSoknad: visible_in_soknad,
            visibleInModia: visible_in_modia,
        })
    );
};
