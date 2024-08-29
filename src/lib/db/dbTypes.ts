import {Knex} from "knex";
import {Severity} from "@/lib/api/types";
import {TemplateUpdate} from "knex/types/tables.js";

export type RowMapper<Ttablerow, Tobject> = (row: Ttablerow) => Tobject;

declare module "knex/types/tables.js" {
    type DriftsmeldingSelect = {
        id: number;
        severity: Severity;
        text: string;
        created_at: Date;
        expires_at: Date | null;
        publish_at: Date | null;
        visible_in_soknad: boolean;
        visible_in_innsyn: boolean;
        visible_in_modia: boolean;
    };

    type DriftsmeldingInsert = Omit<DriftsmeldingSelect, "id" | "created_at">;
    type DriftsmeldingUpdate = Partial<Omit<DriftsmeldingSelect, "id">>;

    type TemplateSelect = {
        id: number;
        created_at: Date;
        title: string;
        text: string;
    };

    type TemplateInsert = Omit<TemplateSelect, "id" | "created_at">;
    type TemplateUpdate = Partial<Omit<TemplateSelect, "id">>;

    interface Tables {
        driftsmelding: Knex.CompositeTableType<DriftsmeldingSelect, DriftsmeldingInsert, DriftsmeldingUpdate>;
        meldingsmal: Knex.CompositeTableType<TemplateSelect, TemplateInsert, TemplateUpdate>;
    }
}
