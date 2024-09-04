import {SessionLevel} from "@/lib/auth";
import {ReactNode} from "react";
import {BodyShort, Link} from "@navikt/ds-react";
import {BASE_PATH} from "../../next.config.mjs";

export const RequireAdmin = async ({authStatus, children}: {authStatus: SessionLevel; children: ReactNode}) => {
    switch (authStatus) {
        case "admin":
            return <>{children}</>;
        case "invalid":
            return (
                <BodyShort>
                    Du må være logget inn med Entra ID for å endre driftsmeldinger.{" "}
                    <Link href={`${BASE_PATH}/oauth2/login?redirect=${BASE_PATH}`}>Logg inn</Link>
                </BodyShort>
            );
        case "guest":
            return (
                <BodyShort>
                    Du må være medlem av gruppen «digisos-driftsmeldinger» for å endre driftsmeldinger.
                </BodyShort>
            );
    }
};
