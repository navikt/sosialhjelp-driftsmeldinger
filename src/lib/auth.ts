import {getToken, validateToken} from "@navikt/oasis";
import {headers} from "next/headers";
import {jwtDecode, JwtPayload} from "jwt-decode";

const DIGISOS_DRIFTSMELDINGER_GROUP = "47d0e2d1-3c77-4901-8122-56d0c896c425";

// This is not an exhaustive definition.
type WonderwallJwtPayload = JwtPayload & {groups?: string; name?: string};

export type LoginStatus = "guest" | "invalid" | "admin";

/**
 * Get the current wonderwall authentication status using oasis.
 *
 * @returns "admin" if the user is authenticated and is in group DIGISOS_DRIFTSMELDINGER_GROUP.
 * @returns "guest" if no token is present, or not in group DIGISOS_DRIFTSMELDINGER_GROUP.
 * @returns "invalid" if the token is invalid.
 **/
export const getAuthStatus = async (): Promise<LoginStatus> => {
    const token = getToken(headers());
    if (!token) return "guest";

    const validation = await validateToken(token);
    if (!validation.ok) return "invalid";

    const decoded = jwtDecode<WonderwallJwtPayload>(token);
    if (!decoded.groups) return "guest";

    const groups = JSON.parse(decoded.groups);

    if (groups.includes(DIGISOS_DRIFTSMELDINGER_GROUP)) return "admin";
    return "guest";
};
