import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {createDriftsmelding} from "./messages/createDriftsmelding";
import {updateDriftsmeldingById} from "./messages/updateDriftsmeldingById";
import {deleteDriftsmeldingById} from "./messages/deleteDriftsmeldingById";
import {createTemplate} from "./templates/createTemplate";
import {updateTemplateById} from "./templates/updateTemplateById";
import {deleteTemplateById} from "./templates/deleteTemplateById";
import {fetchTemplateById} from "./templates/fetchTemplateById";
import type {NewEntry, Driftsmelding} from "@/lib/api/types";

const mocks = vi.hoisted(() => ({database: vi.fn()}));
vi.mock("@/lib/db/database", () => ({database: mocks.database}));
vi.mock("@navikt/oasis", () => ({getToken: vi.fn(), validateAzureToken: vi.fn()}));
vi.mock("next/headers", () => ({headers: vi.fn()}));

const message: NewEntry<Driftsmelding> = {
    text: "Test",
    severity: "warning",
    visibleInSoknad: true,
    visibleInInnsyn: false,
    visibleInModia: false,
    expiresAt: null,
    publishAt: null,
};
const template = {title: "Test", text: "Test"};
const actions = [
    ["create message", () => createDriftsmelding(message)],
    ["update message", () => updateDriftsmeldingById(1, message)],
    ["delete message", () => deleteDriftsmeldingById(1)],
    ["create template", () => createTemplate(template)],
    ["update template", () => updateTemplateById(1, template)],
    ["delete template", () => deleteTemplateById(1)],
    ["fetch template", () => fetchTemplateById(1)],
] as const;

beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("NODE_ENV", "test");
});
afterEach(() => vi.unstubAllEnvs());

describe.each(actions)("%s", (_name, action) => {
    it.each(["guest", "invalid"])("rejects %s before accessing the database", async (role) => {
        vi.stubEnv("NEXT_PUBLIC_OVERRIDE_ROLE", role);
        await expect(action()).rejects.toThrow("Ikke tilgang");
        expect(mocks.database).not.toHaveBeenCalled();
    });

    it("allows an admin to reach the database", async () => {
        vi.stubEnv("NEXT_PUBLIC_OVERRIDE_ROLE", "admin");
        const query = {
            insert: vi.fn().mockReturnThis(),
            returning: vi.fn().mockResolvedValue([{id: 1}]),
            where: vi.fn().mockReturnThis(),
            update: vi.fn().mockResolvedValue(1),
            delete: vi.fn().mockResolvedValue(1),
            first: vi.fn().mockResolvedValue({id: 1, ...template}),
        };
        mocks.database.mockReturnValue(query);
        await expect(action()).resolves.toBeDefined();
        expect(mocks.database).toHaveBeenCalledOnce();
    });
});
