"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/types/types";

export type NyDriftsmelding = Omit<Driftsmelding, "id" | "createdAt">;

export const createDriftsmelding = async ({
    severity,
    text,
    visibleInInnsyn,
    visibleInModia,
    visibleInSoknad,
    expiresAt,
}: NyDriftsmelding) => {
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
