"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/types/types";

type NyDriftsmelding = Omit<Driftsmelding, "id" | "createdAt">;

export const createDriftsmelding = async ({
    severity,
    text,
    visibleInInnsyn,
    visibleInModia,
    visibleInSoknad,
}: NyDriftsmelding) =>
    database("driftsmelding").insert({
        text,
        severity,
        visible_in_soknad: visibleInSoknad,
        visible_in_innsyn: visibleInInnsyn,
        visible_in_modia: visibleInModia,
    });
