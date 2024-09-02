import {Knex} from "knex";
import {database} from "@/lib/db/database";
import {DriftsmeldingSelect} from "knex/types/tables.js";

/** predicate: is "driftsmelding.expires_at" null or in the past? */
export const hasExpiredYet =
    (hasExpiredYet: boolean): Knex.QueryCallback =>
    (builder: Knex.QueryBuilder<DriftsmeldingSelect>) =>
        hasExpiredYet
            ? builder.whereNotNull("expires_at").andWhere("expires_at", "<=", database.fn.now())
            : builder.whereNull("expires_at").orWhere("expires_at", ">=", database.fn.now());
