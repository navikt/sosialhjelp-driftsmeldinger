import type {Knex} from "knex";
import * as fs from "node:fs";

type env = "production";

let connection: Knex.PgConnectionConfig = {};

if (process.env.POSTGRES_URL) {
    connection = {
        host: process.env.POSTGRES_HOST,
        port: parseInt(process.env.POSTGRES_PORT!),
        user: process.env.POSTGRES_USERNAME,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DATABASE,

        ssl: {
            checkServerIdentity: (_, __) => undefined,
            rejectUnauthorized: false,
            cert: fs.readFileSync(process.env.POSTGRES_SSLCERT!).toString(),
            key: fs.readFileSync(process.env.POSTGRES_SSLKEY!).toString(),
            ca: fs.readFileSync(process.env.POSTGRES_SSLROOTCERT!).toString(),
            host: `${process.env.GCP_TEAM_PROJECT_ID}:${process.env.NAIS_APP_NAME}`,
        },
    };
}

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
        connection,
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
