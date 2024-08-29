import {Knex} from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable("driftsmelding", (table) => {
        table.timestamp("expires_at").alter();
        table.timestamp("publish_at").alter();
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.alterTable("driftsmelding", (table) => {
        table.date("expires_at").alter();
        table.date("publish_at").alter();
    });
}
