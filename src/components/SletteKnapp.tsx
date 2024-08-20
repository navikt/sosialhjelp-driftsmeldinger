"use client";

import {Button} from "@navikt/ds-react";

export const SletteKnapp = ({onClick}: {onClick: () => Promise<void>}) => {
    return (
        <Button variant={"danger"} onClick={onClick}>
            Slett
        </Button>
    );
};
