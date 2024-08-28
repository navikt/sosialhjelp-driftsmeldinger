"use server";

import {Template, NewEntry} from "@/lib/api/types";
import {database} from "@/lib/db/database";

const TITLE_CONSTRAINT = "meldingsmal_title_unique";

export const createTemplate = async (template: NewEntry<Template>): Promise<number> => {
    try {
        const [{id}] = await database("meldingsmal").insert(template).returning("id");
        return id;
    } catch (e: any) {
        if (e.constraint === TITLE_CONSTRAINT) throw new Error("En mal med denne tittelen finnes allerede.");
        throw e;
    }
};
