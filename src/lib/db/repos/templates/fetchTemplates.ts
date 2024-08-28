import {Template} from "@/lib/api/types";
import {database} from "@/lib/db/database";

export const fetchTemplates = async (): Promise<Template[]> => {
    return database("meldingsmal").orderBy("created_at", "asc");
};
