const config = require("../../../knexfile");

const env = process.env.NODE_ENV === "production" ? "production" : "development";

export const database = require("knex")(config["production"]);
