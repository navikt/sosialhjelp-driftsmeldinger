import type {Knex} from "knex";

const connectionString = process.env.POSTGRES_URL;

type env = "production";
// @ts-ignore
// @ts-ignore
const config: Record<env, Knex.Config> = {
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
            port: parseInt(process.env.POSTGRES_PORT!),
            user: process.env.POSTGRES_USERNAME,
            password: process.env.POSTGRES_PASSWORD,
            database: process.env.POSTGRES_DATABASE,

            ssl: {
                /* @ts-expect-error */
                sslmode: process.env.POSTGRES_SSLMODE,
                sslkey: process.env.POSTGRES_SSLKEY,
                sslcert: process.env.POSTGRES_SSLCERT,
                sslrootcert: process.env.POSTGRES_SSLROOTCERT,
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
    },
} as const;

module.exports = config;
