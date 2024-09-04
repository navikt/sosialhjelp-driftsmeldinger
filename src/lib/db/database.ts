import {Knex} from "knex";

// @ts-expect-error - knexfile is not a module
import config from "../../../knexfile";

const env = process.env.NODE_ENV === "production" ? "production" : "development";

// eslint-disable-next-line @typescript-eslint/no-var-requires
export const database: Knex = require("knex")(config[env]);
