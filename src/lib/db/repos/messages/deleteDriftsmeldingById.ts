"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/api/types";

export async function deleteDriftsmeldingById(id: Driftsmelding["id"]) {
    return await database("driftsmelding").where({id}).delete();
}
