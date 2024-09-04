import {describe, it, beforeAll, afterAll, beforeEach, expect} from "vitest";
import {database} from "@/lib/db/database";
import {hasAudience} from "@/lib/db/predicates/driftsmelding/hasAudience";
import {DriftsmeldingInsert, DriftsmeldingSelect} from "knex/types/tables.js";
import {Audience} from "@/lib/api/types";

const defaultDriftsmelding: Omit<DriftsmeldingInsert, "id"> = {
    severity: "error",
    text: "",
    expires_at: null,
    publish_at: null,
    visible_in_soknad: false,
    visible_in_innsyn: false,
    visible_in_modia: false,
};

const SEEDS: Omit<DriftsmeldingSelect, "created_at">[] = [
    {
        ...defaultDriftsmelding,
        id: 1,
        visible_in_soknad: true, // Visible in soknad only
    },
    {
        ...defaultDriftsmelding,
        id: 2,
        visible_in_modia: true, // Visible in modia only
    },
    {
        ...defaultDriftsmelding,
        id: 3,
        visible_in_innsyn: true, // Visible in innsyn only
    },
    {
        ...defaultDriftsmelding,
        id: 4,
        visible_in_soknad: true,
        visible_in_modia: true, // Visible in both soknad and modia
    },
];

describe("hasAudience Integration Test", () => {
    beforeAll(async () => database.migrate.latest());
    afterAll(async () => database.destroy());
    beforeEach(async () => {
        await database("driftsmelding").truncate();
        await database<
            Pick<DriftsmeldingSelect, "id" | "visible_in_soknad" | "visible_in_modia" | "visible_in_innsyn">
        >("driftsmelding").insert(SEEDS);
    });

    it("should return records visible to 'soknad' audience", async () => {
        const results = await database("driftsmelding").where(hasAudience("soknad" as Audience));

        // Expect records with visible_in_soknad: true (id 1 and 4) to be returned
        expect(results).toHaveLength(2);
        const ids = results.map((row) => row.id);
        expect(ids).toContain(1);
        expect(ids).toContain(4);
        expect(ids).not.toContain(2); // Not visible in soknad
        expect(ids).not.toContain(3); // Not visible in soknad
    });

    it("should return records visible to 'modia' audience", async () => {
        const results = await database("driftsmelding").where(hasAudience("modia" as Audience));

        // Expect records with visible_in_modia: true (id 2 and 4) to be returned
        expect(results).toHaveLength(2);
        const ids = results.map((row) => row.id);
        expect(ids).toContain(2);
        expect(ids).toContain(4);
        expect(ids).not.toContain(1); // Not visible in modia
        expect(ids).not.toContain(3); // Not visible in modia
    });

    it("should return records visible to 'innsyn' audience", async () => {
        const results = await database("driftsmelding").where(hasAudience("innsyn" as Audience));

        // Expect records with visible_in_innsyn: true (id 3) to be returned
        expect(results).toHaveLength(1);
        expect(results[0].id).toBe(3);
    });

    it("should handle an empty table without errors", async () => {
        // Truncate the table to ensure it's empty
        await database("driftsmelding").truncate();

        const soknadResults = await database("driftsmelding").where(hasAudience("soknad" as Audience));
        const modiaResults = await database("driftsmelding").where(hasAudience("modia" as Audience));
        const innsynResults = await database("driftsmelding").where(hasAudience("innsyn" as Audience));

        // All should return empty arrays
        expect(soknadResults).toHaveLength(0);
        expect(modiaResults).toHaveLength(0);
        expect(innsynResults).toHaveLength(0);
    });
});
