import {Knex} from "knex";
import {Severity} from "@/lib/api/types";

declare module "knex/types/tables.js" {
    interface DriftsmeldingRow {
        id: number;
        severity: Severity;
        text: string;
        created_at: Date;
        expires_at: Date | null;
        visible_in_soknad: boolean;
        visible_in_innsyn: boolean;
        visible_in_modia: boolean;
    }

    interface MalRow {
        id: number;
        created_at: Date;
        title: string;
        text: string;
    }

    interface Tables {
        driftsmelding: Knex.CompositeTableType<
            // Typen for select
            DriftsmeldingRow,
            // For insert
            Omit<DriftsmeldingRow, "id" | "created_at">,
            // For update
            Partial<Omit<DriftsmeldingRow, "id">>
        >;
        meldingsmal: Knex.CompositeTableType<
            MalRow,
            Omit<DriftsmeldingRow, "id" | "created_at">,
            Partial<Omit<DriftsmeldingRow, "id">>
        >;
    }
}
