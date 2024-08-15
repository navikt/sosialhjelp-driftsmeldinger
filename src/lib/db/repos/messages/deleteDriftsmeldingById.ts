"use server";

import { database } from "@/lib/db/database";
import { Driftsmelding } from "@/lib/types";

export async function deleteDriftsmeldingById(id: Driftsmelding["id"]) {
  return database("driftsmelding").where({ id }).delete();
}
