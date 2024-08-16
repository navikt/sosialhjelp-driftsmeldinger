import type {Knex} from "knex";

// Update with your config settings.

const config: {[key: string]: Knex.Config} = {
    development: {
        client: "postgresql",
        connection: {
            database: "digisos-driftsmeldinger",
            user: "postgres",
            password: "password",
            port: 54320,
        },
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            tableName: "knex_migrations",
        },
    },

    production: {
        client: "postgresql",
        connection: {
            connectionString: process.env.DATABASE_URL,
        },
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            tableName: "knex_migrations",
        },
    },
};

module.exports = config;
