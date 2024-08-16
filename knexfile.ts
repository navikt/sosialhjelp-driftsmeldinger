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
            host: process.env.DATABASE_HOST,
            port: parseInt(process.env.DATABASE_PORT!),
            database: process.env.DATABASE_DATABASE,
            user: process.env.DATABASE_USERNAME,
            password: process.env.DATABASE_PASSWORD,
            ssl: true,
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
