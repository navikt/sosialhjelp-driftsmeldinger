export const database = require("knex")({
    client: "pg",
    connection: process.env.POSTGRES_URL,
    searchPath: ["knex", "public"],
});
