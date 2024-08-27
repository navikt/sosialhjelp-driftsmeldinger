import {Knex} from "knex";

const config = require("../../../knexfile");

const env = process.env.NODE_ENV === "production" ? "production" : "development";

export const database: Knex = require("knex")(config[env]);
