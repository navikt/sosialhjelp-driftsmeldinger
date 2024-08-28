"use server";

import {Template, NewEntry} from "@/lib/api/types";
import {database} from "@/lib/db/database";

const DUPLICATE_TITLE = "meldingsmal_title_unique";
const TITLE_TOO_SHORT = "meldingsmal_title_check";
export const createTemplate = async (template: NewEntry<Template>): Promise<number> => {
    try {
        const [{id}] = await database("meldingsmal").insert(template).returning("id");
        return id;
    } catch (e: any) {
        if (e.constraint === DUPLICATE_TITLE) throw new Error("En mal med denne tittelen finnes allerede.");
        if (e.constraint === TITLE_TOO_SHORT) throw new Error("Tittelen kan ikke være blank.");

        throw e;
    }
};
