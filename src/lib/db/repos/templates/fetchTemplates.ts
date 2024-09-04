import {Template} from "@/lib/api/types";
import {database} from "@/lib/db/database";
import {oldestCreationFirst} from "@/lib/db/orderings";

export const fetchTemplates = async (): Promise<Template[]> => {
    return database("meldingsmal").orderBy(...oldestCreationFirst);
};
