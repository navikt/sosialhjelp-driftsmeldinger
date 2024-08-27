"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding, NewEntry} from "@/lib/api/types";

export const createDriftsmelding = async ({
    severity,
    text,
    visibleInInnsyn,
    visibleInModia,
    visibleInSoknad,
    expiresAt,
}: NewEntry<Driftsmelding>) => {
    const [{id}] = await database("driftsmelding")
        .insert({
            text,
            severity,
            expires_at: expiresAt,
            visible_in_soknad: visibleInSoknad,
            visible_in_innsyn: visibleInInnsyn,
            visible_in_modia: visibleInModia,
        })
        .returning("id");

    return id;
};
