import type {Knex} from "knex";

const connectionString = process.env.POSTGRES_URL;

type env = "production";

const connection: Knex.PgConnectionConfig = {
    connectionString,
    ssl: {
        checkServerIdentity: (_, __) => undefined,
        rejectUnauthorized: false,
        servername: "teamdigisos-dev-46f0:sosialhjelp-driftsmeldinger",
    },
};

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
