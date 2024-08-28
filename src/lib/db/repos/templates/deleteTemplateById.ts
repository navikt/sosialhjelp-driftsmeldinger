"use server";

import {database} from "@/lib/db/database";
import {Template} from "@/lib/api/types";

export async function deleteTemplateById(id: Template["id"]) {
    return database("meldingsmal").where({id}).delete();
}
