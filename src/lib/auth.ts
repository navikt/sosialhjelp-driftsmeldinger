import {getToken} from "@navikt/oasis";
import {headers} from "next/headers";
import {JwtPayload} from "jwt-decode";
import {validateAzureToken} from "@navikt/oasis/dist/validate";
import {logger} from "@navikt/next-logger";

const DIGISOS_DRIFTSMELDINGER_GROUP = "47d0e2d1-3c77-4901-8122-56d0c896c425";

// This is not an exhaustive definition.
type WonderwallJwtPayload = JwtPayload & {groups?: string; name?: string};

export const SessionLevel = ["guest", "invalid", "admin"] as const;
export type SessionLevel = (typeof SessionLevel)[number];

/**
 * Get the current wonderwall authentication status using oasis.
 *
 * @returns The contents of NEXT_PUBLIC_OVERRIDE_ROLE if it is set.
 * @returns "admin" if the user is authenticated and is in group DIGISOS_DRIFTSMELDINGER_GROUP.
 * @returns "guest" if no token is present, or not in group DIGISOS_DRIFTSMELDINGER_GROUP.
 * @returns "invalid" if the token is invalid.
 **/
export const getSessionLevel = async (): Promise<SessionLevel> => {
    const override = process.env.NEXT_PUBLIC_OVERRIDE_ROLE;

    if (override?.length) {
        if (!SessionLevel.includes(override as SessionLevel)) {
            throw new Error(`Invalid NEXT_PUBLIC_OVERRIDE_ROLE: ${override}`);
        }
        return override as SessionLevel;
    }

    const token = getToken(headers());
    if (!token) return "guest";

    const validation = await validateAzureToken(token);
    if (!validation.ok) return "invalid";

    const payload = validation.payload as WonderwallJwtPayload;
    logger.info(payload, "Got payload from wonderwall");

    if (!payload.groups) return "guest";

    if (payload.groups.includes(DIGISOS_DRIFTSMELDINGER_GROUP)) return "admin";
    return "guest";
};
