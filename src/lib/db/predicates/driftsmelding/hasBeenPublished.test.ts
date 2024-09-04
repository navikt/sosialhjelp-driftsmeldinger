import {describe, it, beforeAll, afterAll, beforeEach, expect} from "vitest";
import {database} from "@/lib/db/database";
import {hasBeenPublished} from "@/lib/db/predicates/driftsmelding/hasBeenPublished";
import {add, sub} from "date-fns";
import {DriftsmeldingInsert, DriftsmeldingSelect} from "knex/types/tables.js";

const defaultDriftsmelding: Omit<DriftsmeldingInsert, "id" | "publish_at"> = {
    severity: "error",
    text: "",
    expires_at: null,
    visible_in_soknad: true,
    visible_in_innsyn: false,
    visible_in_modia: false,
};

const SEEDS: Omit<DriftsmeldingSelect, "created_at">[] = [
    {
        ...defaultDriftsmelding,
        id: 1,
        publish_at: null, // Already published, no publish_at
    },
    {
        ...defaultDriftsmelding,
        id: 2,
        publish_at: sub(new Date(), {days: 1}), // Already published, past date
    },
    {
        ...defaultDriftsmelding,
        id: 3,
        publish_at: add(new Date(), {days: 1}), // Not yet published, future date
    },
];

describe("hasBeenPublished Integration Test", () => {
    beforeAll(async () => database.migrate.latest());
    afterAll(async () => database.destroy());
    beforeEach(async () => {
        await database("driftsmelding").truncate();
        await database<Pick<DriftsmeldingSelect, "id" | "publish_at">>("driftsmelding").insert(SEEDS);
    });

    it("should return published records when hasBeenPublished is true", async () => {
        const results = await database("driftsmelding").where(hasBeenPublished(true));

        // Expect records with no publish_at (id 1) or past publish_at (id 2) to be returned
        expect(results).toHaveLength(2);
        const ids = results.map((row) => row.id);
        expect(ids).toContain(1); // No publish_at
        expect(ids).toContain(2); // Past publish_at
        expect(ids).not.toContain(3); // Future publish_at should not be included
    });

    it("should return unpublished records when hasBeenPublished is false", async () => {
        const results = await database("driftsmelding").where(hasBeenPublished(false));

        // Expect the record with a future publish_at (id 3) to be returned
        expect(results).toHaveLength(1);
        expect(results[0].id).toBe(3);
    });

    it("should handle an empty table without errors", async () => {
        // Truncate the table to ensure it's empty
        await database("driftsmelding").truncate();

        const publishedResults = await database("driftsmelding").where(hasBeenPublished(true));
        const unpublishedResults = await database("driftsmelding").where(hasBeenPublished(false));

        // Both should return empty arrays
        expect(publishedResults).toHaveLength(0);
        expect(unpublishedResults).toHaveLength(0);
    });
});
