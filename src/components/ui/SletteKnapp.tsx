import {Button} from "@navikt/ds-react";

export const SletteKnapp = ({onClick}: {onClick: () => void}) => (
    <Button variant={"danger"} size={"small"} onClick={onClick}>
        Slett
    </Button>
);
