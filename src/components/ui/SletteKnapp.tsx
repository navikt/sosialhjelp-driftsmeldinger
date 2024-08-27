"use client";

import {Button} from "@navikt/ds-react";

export const SletteKnapp = ({onClick}: {onClick: () => Promise<void>}) => (
    <Button variant={"danger"} size={"small"} onClick={onClick}>
        Slett
    </Button>
);
