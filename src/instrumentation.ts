import knex from "knex";
import config from "../knexfile";

export async function register() {
    if (process.env.NEXT_RUNTIME === 'nodejs') {
        const migrate = knex(config[process.env.DIGISOS_ENV as "test" | "development" | "production"]).migrate;
        await migrate.latest();
    }
}
