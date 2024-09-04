import {Knex} from "knex";

// @ts-ignore
import config from "../../../knexfile";

const env = process.env.NODE_ENV === "production" ? "production" : "development";

export const database: Knex = require("knex")(config[env]);
