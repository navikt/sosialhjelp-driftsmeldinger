import type {Knex} from "knex";

export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable("meldingsmal", function (table) {
        table.increments("id");
        table.string("title").notNullable().unique().checkLength(">=", 1);
        table.text("text").notNullable();
        table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
    });
}

export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable("meldingsmal");
}
