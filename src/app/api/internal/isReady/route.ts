import {NextResponse} from "next/server";
import knex, {Knex} from "knex";
import config from "../../../../../knexfile";

let db: Knex | null = null;

function getDatabaseInstance() {
    if (!db) {
        const environment = process.env.NODE_ENV;
        db = knex(config[environment]);
    }
    return db;
}

let done = false;

export async function GET() {
    if (done) {
        return NextResponse.json({isReady: true});
    }
    const db = getDatabaseInstance();

    try {
        // Check migration status
        const migrationStatus = await db.migrate.status();
        if (migrationStatus !== 0) {
            console.log("Running database migrations...");
            await db.migrate.latest();
            console.log("Migrations completed.");
        } else {
            console.log("Migrations already up to date.");
        }
        done = true;
        return NextResponse.json({isReady: true});
    } catch (error: unknown) {
        console.error("Error running migrations:", error);
        return NextResponse.json({isReady: false}, {status: 500});
    }
}
