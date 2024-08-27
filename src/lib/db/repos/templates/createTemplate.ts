import {Mal} from "@/lib/api/types";
import {database} from "@/lib/db/database";

export const createTemplate = async (template: Omit<Mal, "id">): Promise<number> => {
    const [{id}] = await database("meldingsmaler").insert(template).returning("id");
    return id;
};
