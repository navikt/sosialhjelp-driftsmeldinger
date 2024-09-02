import {Knex} from "knex";
import {DriftsmeldingSelect} from "knex/types/tables.js";
import {Audience} from "@/lib/api/types";

const audienceColumn: Record<Audience, keyof DriftsmeldingSelect> = {
    modia: "visible_in_modia",
    soknad: "visible_in_soknad",
    innsyn: "visible_in_innsyn",
} as const;

/** predicate: Is this driftsmelding visible to the given audience? */
export const hasAudience =
    (audience: Audience): Knex.QueryCallback =>
    (builder: Knex.QueryBuilder<DriftsmeldingSelect>) =>
        builder.where(audienceColumn[audience], true);
