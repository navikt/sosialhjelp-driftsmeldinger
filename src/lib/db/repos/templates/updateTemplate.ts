import {Mal} from "@/lib/api/types";
import {database} from "@/lib/db/database";

export const updateTemplate = async (id: Mal["id"], data: Partial<Mal>) => {
    await database("meldingsmaler").where({id}).update(data);
};
