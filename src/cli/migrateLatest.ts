#!/usr/bin/env npx tsx

import { getMigrator } from "@/lib/db/migration/getMigrator";
import { handleMigrationResults } from "@/lib/db/migration/handleMigrationResults";

export async function migrateToLatest() {
  console.log("Migrating to latest");
  const { migrator, destroy } = await getMigrator();
  handleMigrationResults(await migrator.migrateToLatest());
  await destroy();
}

(async () => {
  try {
    await migrateToLatest();
  } catch (e) {
    console.error(e);
  }
})();
