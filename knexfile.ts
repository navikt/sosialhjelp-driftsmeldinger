import type {Knex} from "knex";

const connectionString = process.env.POSTGRES_URL;

const config = {
    // development: {
    //     client: "postgresql",
    //     connection: {
    //         database: "digisos-driftsmeldinger",
    //         user: "postgres",
    //         password: "password",
    //         host: "localhost",
    //         port: 54320,
    //     },
    //     pool: {
    //         min: 2,
    //         max: 10,
    //     },
    //     migrations: {
    //         tableName: "knex_migrations",
    //     },
    // } as Knex.Config,

    production: {
        client: "pg",
        connection: {
            connectionString,
            host: process.env.POSTGRES_HOST,
            ssl: {
                rejectUnauthorized: false,
            },
        },
        pool: {
            min: 2,
            max: 10,
        },
        migrations: {
            tableName: "knex_migrations",
        },
        debug: true,
    } as Knex.Config,
} as const;

module.exports = config;
