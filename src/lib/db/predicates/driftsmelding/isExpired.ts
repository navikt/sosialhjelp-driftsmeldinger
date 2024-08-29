import {Knex} from "knex";
import {database} from "@/lib/db/database";
import {DriftsmeldingSelect} from "knex/types/tables.js";

/** Predicate which removes expired driftsmeldinger. */
export const isExpired =
    (isExpired: boolean): Knex.QueryCallback =>
    (builder: Knex.QueryBuilder<DriftsmeldingSelect>) =>
        builder.whereNull("expires_at").orWhere("expires_at", isExpired ? ">" : "<", database.fn.now());
