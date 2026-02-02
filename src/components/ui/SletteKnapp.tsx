import {Button} from "@navikt/ds-react";

export const SletteKnapp = ({onClick}: {onClick: () => void}) => (
    <Button data-color="danger" variant={"primary"} size={"small"} onClick={onClick}>
        Slett
    </Button>
);
