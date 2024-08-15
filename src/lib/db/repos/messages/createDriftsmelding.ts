"use server";

import { database } from "@/lib/db/database";
import { Driftsmelding } from "@/lib/types";

type NyDriftsmelding = Omit<Driftsmelding, "id" | "created_at">;

export const createDriftsmelding = async (melding: NyDriftsmelding) => {
  return await database("driftsmelding").insert(melding);
};
