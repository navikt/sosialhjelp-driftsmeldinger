import {getToken} from "@navikt/oasis";
import {headers} from "next/headers";
import {JwtPayload} from "jwt-decode";
import {validateAzureToken} from "@navikt/oasis";

const DIGISOS_DRIFTSMELDINGER_GROUP = "47d0e2d1-3c77-4901-8122-56d0c896c425";

// This is not an exhaustive definition.
type WonderwallJwtPayload = JwtPayload & {groups?: unknown; idtyp?: string};

export const SessionLevel = ["guest", "invalid", "admin"] as const;
export type SessionLevel = (typeof SessionLevel)[number];

/**
 * Get the current wonderwall authentication status using oasis.
 *
 * @returns The contents of NEXT_PUBLIC_OVERRIDE_ROLE if set outside production.
 * @returns "admin" if the user is authenticated and is in group DIGISOS_DRIFTSMELDINGER_GROUP.
 * @returns "guest" if the validated token is not in group DIGISOS_DRIFTSMELDINGER_GROUP.
 * @returns "invalid" if the token is missing or invalid.
 **/
export const getSessionLevel = async (): Promise<SessionLevel> => {
    const override = process.env.NEXT_PUBLIC_OVERRIDE_ROLE;

    if (process.env.NODE_ENV !== "production" && override?.length) {
        if (!SessionLevel.includes(override as SessionLevel)) {
            throw new Error(`Invalid NEXT_PUBLIC_OVERRIDE_ROLE: ${override}`);
        }
        return override as SessionLevel;
    }

    const token = getToken(await headers());
    if (!token) return "invalid";

    const validation = await validateAzureToken(token);
    if (!validation.ok) return "invalid";

    const payload = validation.payload as WonderwallJwtPayload;

    if (payload.idtyp === "app" || !Array.isArray(payload.groups)) return "guest";

    if (payload.groups.includes(DIGISOS_DRIFTSMELDINGER_GROUP)) return "admin";
    return "guest";
};

export const requireAdmin = async (): Promise<void> => {
    if ((await getSessionLevel()) !== "admin") {
        throw new Error("Ikke tilgang til denne handlingen");
    }
};
