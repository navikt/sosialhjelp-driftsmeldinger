"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding, NewEntry} from "@/lib/api/types";

const ONE_VISIBILITY_CHECK_REQUIRED = "at_least_one_visible_check";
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
    } catch (error: any) {
        if (error?.constraint === ONE_VISIBILITY_CHECK_REQUIRED)
            throw new Error("Meldingen må være synlig i minst én kanal");

        throw error;
    }
};
