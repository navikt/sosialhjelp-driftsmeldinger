"use server";

import {Template} from "@/lib/api/types";
import {database} from "@/lib/db/database";

export const updateTemplateById = async (id: Template["id"], data: Partial<Template>) => {
    await database("meldingsmal").where({id}).update(data);
};
