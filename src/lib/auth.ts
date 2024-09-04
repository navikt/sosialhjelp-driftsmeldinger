import {getToken, validateToken} from "@navikt/oasis";
import {headers} from "next/headers";
import {jwtDecode, JwtPayload} from "jwt-decode";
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
    let override: string | undefined;
    //= undefined; // process.env.NEXT_PUBLIC_OVERRIDE_ROLE;

    if (override?.length) {
        if (!SessionLevel.includes(override as SessionLevel)) {
            throw new Error(`Invalid NEXT_PUBLIC_OVERRIDE_ROLE: ${override}`);
        }
        return override as SessionLevel;
    }
    headers().forEach((key, value) => {
        logger.info(`Got header ${key}: ${value}`);
    });

    const token = getToken(headers());
    logger.info(`Got token ${token}`);
    if (!token) return "guest";

    const validation = await validateToken(token);
    logger.info(`Token validation: ${validation}`);
    if (!validation.ok) return "invalid";

    const decoded = jwtDecode<WonderwallJwtPayload>(token);
    logger.info(`Decoded: ${JSON.stringify(decoded, null, 2)}`);
    if (!decoded.groups) return "guest";

    const groups = JSON.parse(decoded.groups);
    logger.info(`Groups: ${groups}`);

    if (groups.includes(DIGISOS_DRIFTSMELDINGER_GROUP)) return "admin";
    return "guest";
};
