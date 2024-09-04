import {describe, it, beforeAll, afterAll, beforeEach, expect} from "vitest";
import {database} from "@/lib/db/database";
import {hasExpiredYet} from "@/lib/db/predicates/driftsmelding/hasExpiredYet";
import {add, sub} from "date-fns";
import {DriftsmeldingInsert, DriftsmeldingSelect} from "knex/types/tables.js";

const defaultDriftsmelding: Omit<DriftsmeldingInsert, "id" | "expires_at"> = {
    severity: "error",
    text: "",
    publish_at: null,
    visible_in_soknad: true,
    visible_in_innsyn: false,
    visible_in_modia: false,
};

const SEEDS: Omit<DriftsmeldingSelect, "created_at">[] = [
    {
        ...defaultDriftsmelding,
        id: 1,
        expires_at: sub(new Date(), {years: 1}),
    }, // Expired
    {
        ...defaultDriftsmelding,
        id: 2,
        expires_at: add(new Date(), {years: 1}),
    }, // Not expired
    {...defaultDriftsmelding, id: 3, expires_at: null}, // No expiry
];

describe("hasExpiredYet Integration Test", () => {
    beforeAll(async () => {
        await database.migrate.latest();
    });

    afterAll(async () => {
        await database.destroy();
    });

    beforeEach(async () => {
        // Clean the table before each test to ensure a fresh state
        await database("driftsmelding").truncate();

        await database<Pick<DriftsmeldingSelect, "id" | "expires_at">>("driftsmelding").insert(SEEDS);
    });

    it("should return expired records when hasExpiredYet is true", async () => {
        const results = await database("driftsmelding").where(hasExpiredYet(true));

        console.log(results);
        // Expect only the expired record (id 1) to be returned
        expect(results).toHaveLength(1);
        expect(results[0].id).toBe(1);
    });

    it("should return non-expired or no-expiry records when hasExpiredYet is false", async () => {
        const results = await database("driftsmelding").where(hasExpiredYet(false));

        // Expect the non-expired record (id 2) and the no-expiry record (id 3) to be returned
        expect(results).toHaveLength(2);
        const ids = results.map((row) => row.id);
        expect(ids).toContain(2);
        expect(ids).toContain(3);
    });
});
