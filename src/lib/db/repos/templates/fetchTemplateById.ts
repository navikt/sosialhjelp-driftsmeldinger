"use server";

import {Template} from "@/lib/api/types";
import {database} from "@/lib/db/database";
import {requireAdmin} from "@/lib/auth";

export const fetchTemplateById = async (templateId: Template["id"]): Promise<Template> => {
    await requireAdmin();
    const template = await database("meldingsmal").where({id: templateId}).first();
    if (!template) throw new Error(`Template with id ${templateId} not found`);
    return template;
};
