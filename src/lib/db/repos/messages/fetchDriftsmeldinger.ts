import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/types/types";

export const fetchDriftsmeldinger = async (): Promise<Driftsmelding[]> => {
    const rows = await database("driftsmelding");

    return rows.map(
        (row: any): Driftsmelding => ({
            id: row.id,
            text: row.text,
            createdAt: row.created_at,
            severity: row.severity,
            visibleInInnsyn: row.visible_in_innsyn,
            visibleInSoknad: row.visible_in_soknad,
            visibleInModia: row.visible_in_modia,
        })
    );
};
