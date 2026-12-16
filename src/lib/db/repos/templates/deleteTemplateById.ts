"use server";

import {database} from "@/lib/db/database";
import {Template} from "@/lib/api/types";
import {requireAdmin} from "@/lib/auth";

export async function deleteTemplateById(id: Template["id"]) {
    await requireAdmin();
    return database("meldingsmal").where({id}).delete();
}
