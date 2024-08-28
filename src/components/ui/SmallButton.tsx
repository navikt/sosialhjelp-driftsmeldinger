import {Button, ButtonProps} from "@navikt/ds-react";

/** En liten knapp, med en div inni, flex gap-2 items-center, for enkel bruk med ikoner */
export const SmallButton = ({children, ...rest}: ButtonProps) => (
    <Button size={"small"} {...rest}>
        <div className={"flex gap-2 items-center"}>{children}</div>
    </Button>
);
