"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";
import {requireAdmin} from "@/lib/auth";

export async function deleteDriftsmeldingById(id: Driftsmelding["id"]) {
    await requireAdmin();
    return database("driftsmelding").where({id}).delete();
}
