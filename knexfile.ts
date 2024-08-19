import type {Knex} from "knex";

// Update with your config settings.

console.log("Database config:");
console.log("POSTGRES_HOST: " + process.env.POSTGRES_HOST);
console.log("POSTGRES_PORT: " + process.env.POSTGRES_PORT);
console.log("POSTGRES_DATABASE: " + process.env.POSTGRES_DATABASE);
console.log("POSTGRES_USERNAME: " + process.env.POSTGRES_USERNAME);

Object.keys(process.env).forEach((key) => {
    console.log(key + ": redacted");
    // Dump if the key contains _DATABASE
    if (key.includes("_DATABASE")) {
        console.log(key + ": " + process.env[key]);
    }
});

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
            host: process.env.POSTGRES_HOST,
            port: parseInt(process.env.POSTGRES_PORT!),
            database: process.env.POSTGRES_DATABASE,
            user: process.env.POSTGRES_USERNAME,
            password: process.env.POSTGRES_PASSWORD,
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
