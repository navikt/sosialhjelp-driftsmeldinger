import {Knex} from "knex";
import {database} from "@/lib/db/database";
import {DriftsmeldingSelect} from "knex/types/tables.js";

/** Predicate which removes driftsmeldinger which have not yet been published. */
export const hasBeenPublished =
    (hasBeenPublished: boolean): Knex.QueryCallback =>
    (builder: Knex.QueryBuilder<DriftsmeldingSelect>) => {
        if (hasBeenPublished) {
            // Has been published, or was never held for publication
            builder.where(function () {
                this.whereNull("publish_at").orWhere("publish_at", "<=", database.fn.now());
            });
        } else {
            // Publication has a set pending date, and it has not yet arrived
            builder.where("publish_at", ">", database.fn.now());
        }
    };
