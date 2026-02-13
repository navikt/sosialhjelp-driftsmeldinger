"use client";

import React from "react";
import {BodyShort} from "@navikt/ds-react";

const Environment = (): React.JSX.Element => {
    const environment = process.env.NEXT_PUBLIC_DIGISOS_ENV
        ? `Miljø: ${process.env.NEXT_PUBLIC_DIGISOS_ENV}`
        : "(kjører ikke i digisos-miljø)";
    return (
        <BodyShort spacing className={"pl-1"}>
            {environment}
        </BodyShort>
    );
};

export default Environment;
