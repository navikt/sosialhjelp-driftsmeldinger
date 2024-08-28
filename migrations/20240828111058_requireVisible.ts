import type {Knex} from "knex";

export async function up(knex: Knex): Promise<void> {
    return knex.schema.raw(`
    ALTER TABLE driftsmelding
    ADD CONSTRAINT at_least_one_visible_check
    CHECK (
      "visible_in_soknad" = true OR 
      "visible_in_innsyn" = true OR 
      "visible_in_modia" = true
    );
  `);
}

export async function down(knex: Knex): Promise<void> {
    return knex.schema.alterTable("driftsmelding", function (table) {
        table.dropChecks("at_least_one_visible_check");
    });
}
