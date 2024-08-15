#!/usr/bin/env npx tsx

import { getMigrator } from "@/lib/db/migration/getMigrator";
import { handleMigrationResults } from "@/lib/db/migration/handleMigrationResults";

export async function migrateDown() {
  console.log("Migrating one step down");
  const { migrator, destroy } = await getMigrator();
  try {
    handleMigrationResults(await migrator.migrateDown());
  } catch (e) {
    console.error(e);
    process.exit(1);
  } finally {
    await destroy();
  }
}

(async () => {
  try {
    await migrateDown();
  } catch (e) {
    console.error(e);
  }
})();
