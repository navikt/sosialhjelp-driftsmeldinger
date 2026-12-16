import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {getSessionLevel, requireAdmin} from "./auth";

const mocks = vi.hoisted(() => ({
    getToken: vi.fn(),
    headers: vi.fn(),
    validateAzureToken: vi.fn(),
}));

vi.mock("@navikt/oasis", () => ({getToken: mocks.getToken, validateAzureToken: mocks.validateAzureToken}));
vi.mock("next/headers", () => ({headers: mocks.headers}));

const group = "47d0e2d1-3c77-4901-8122-56d0c896c425";

beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_OVERRIDE_ROLE", "");
    mocks.headers.mockResolvedValue(new Headers());
    mocks.getToken.mockReturnValue("token");
});

afterEach(() => vi.unstubAllEnvs());

describe("getSessionLevel", () => {
    it("rejects a missing or invalid token", async () => {
        mocks.getToken.mockReturnValueOnce(null);
        expect(await getSessionLevel()).toBe("invalid");
        mocks.validateAzureToken.mockResolvedValueOnce({ok: false});
        expect(await getSessionLevel()).toBe("invalid");
    });

    it("accepts only a validated user token with the admin group", async () => {
        mocks.validateAzureToken.mockResolvedValue({ok: true, payload: {groups: [group]}});
        expect(await getSessionLevel()).toBe("admin");
        await expect(requireAdmin()).resolves.toBeUndefined();
    });

    it.each([
        {groups: []},
        {groups: ["another-group"]},
        {groups: group},
        {groups: [`prefix-${group}-suffix`]},
        {groups: [group], idtyp: "app"},
        {},
    ])("denies a token with insufficient or malformed claims: %j", async (payload) => {
        mocks.validateAzureToken.mockResolvedValue({ok: true, payload});
        expect(await getSessionLevel()).toBe("guest");
        await expect(requireAdmin()).rejects.toThrow();
    });

    it("ignores the role override in production", async () => {
        vi.stubEnv("NEXT_PUBLIC_OVERRIDE_ROLE", "admin");
        mocks.getToken.mockReturnValue(null);
        expect(await getSessionLevel()).toBe("invalid");
        await expect(requireAdmin()).rejects.toThrow();
    });

    it("allows a valid role override in development", async () => {
        vi.stubEnv("NODE_ENV", "development");
        vi.stubEnv("NEXT_PUBLIC_OVERRIDE_ROLE", "admin");
        await expect(requireAdmin()).resolves.toBeUndefined();
        expect(mocks.validateAzureToken).not.toHaveBeenCalled();
    });

    it("rejects an unknown role override", async () => {
        vi.stubEnv("NODE_ENV", "development");
        vi.stubEnv("NEXT_PUBLIC_OVERRIDE_ROLE", "unknown");
        await expect(getSessionLevel()).rejects.toThrow();
    });
});
