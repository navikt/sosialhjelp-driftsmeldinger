import type {Knex} from "knex";
import * as fs from "node:fs";

type env = "test" | "production" | "development";

const getProdConnection = () => ({
    host: process.env.POSTGRES_HOST,
    port: parseInt(process.env.POSTGRES_PORT!),
    user: process.env.POSTGRES_USERNAME,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DATABASE,

    ssl: {
        checkServerIdentity: (_: any, __: any) => undefined,
        rejectUnauthorized: false,
        cert: fs.readFileSync(process.env.POSTGRES_SSLCERT!).toString(),
        key: fs.readFileSync(process.env.POSTGRES_SSLKEY!).toString(),
        ca: fs.readFileSync(process.env.POSTGRES_SSLROOTCERT!).toString(),
        host: `${process.env.GCP_TEAM_PROJECT_ID}:${process.env.NAIS_APP_NAME}`,
    },
});

const defaultConfig = {
    migrations: {
        tableName: "knex_migrations",
    },
};

const config: Record<env, Knex.Config> = {
    test: {
        ...defaultConfig,
        client: "sqlite3",
        connection: {
            filename: ":memory:",
        },
    },
    development: {
        ...defaultConfig,
        client: "postgresql",
        connection: {
            database: "driftsmeldinger",
            user: "postgres",
            password: "password",
            host: "localhost",
            port: 54320,
        },
        pool: {
            min: 2,
            max: 10,
        },
    } as Knex.Config,

    production: {
        ...defaultConfig,
        client: "pg",
        connection: process.env.POSTGRES_USERNAME && getProdConnection(),
        pool: {
            min: 2,
            max: 10,
        },
    },
} as const;

module.exports = config;
