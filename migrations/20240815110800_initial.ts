import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable("driftsmelding", function (table) {
    table.increments("id");
    table.string("severity", 255).notNullable();
    table.text("text").notNullable();
    table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
    table.boolean("visible_in_soknad").defaultTo(false).notNullable();
    table.boolean("visible_in_innsyn").defaultTo(false).notNullable();
    table.boolean("visible_in_modia").defaultTo(false).notNullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable("driftsmelding");
}
