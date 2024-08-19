import type {Knex} from "knex";

// Update with your config settings.

console.log("Database config:");
console.log("POSTGRES_HOST: " + process.env.POSTGRES_HOST);
console.log("POSTGRES_PORT: " + process.env.POSTGRES_PORT);
console.log("POSTGRES_DATABASE: " + process.env.POSTGRES_DATABASE);
console.log("POSTGRES_USERNAME: " + process.env.POSTGRES_USERNAME);
console.log("POSTGRES_URL: " + process.env.POSTGRES_URL!.replace(process.env.POSTGRES_URL!, "PASSWORD_REDACTED"));

const connectionString = process.env
    .POSTGRES_URL!.replace("sslmode=verify-full", "sslmode=verify-ca")
    .replace(process.env.POSTGRES_URL!, "PASSWORD_REDACTED");

console.log("connectionString: " + connectionString);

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
            connectionString: process.env.POSTGRES_URL + "&sslmode=verify-ca",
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
