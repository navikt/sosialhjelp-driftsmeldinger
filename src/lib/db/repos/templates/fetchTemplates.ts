import {Mal} from "@/lib/api/types";
import {database} from "@/lib/db/database";

export const fetchMaler = async (): Promise<Mal[]> => {
    return await database("meldingsmaler");
};
