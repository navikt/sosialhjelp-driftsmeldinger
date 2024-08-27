"use server";

import {Template, NewEntry} from "@/lib/api/types";
import {database} from "@/lib/db/database";

export const createTemplate = async (template: NewEntry<Template>): Promise<number> => {
    const [{id}] = await database("meldingsmal").insert(template).returning("id");
    return id;
};
