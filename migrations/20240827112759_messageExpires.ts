import type {Knex} from "knex";

export async function up(knex: Knex): Promise<void> {
    return knex.schema.table("driftsmelding", function (table) {
        table.date("expires_at").nullable();
    });
}

export async function down(knex: Knex): Promise<void> {
    return knex.schema.table("driftsmelding", function (table) {
        table.dropColumn("expires_at");
    });
}
