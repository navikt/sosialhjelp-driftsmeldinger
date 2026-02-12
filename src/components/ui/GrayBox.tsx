import {ReactNode} from "react";

export const GrayBox = ({children}: {children: ReactNode}) => (
    <div className={"bg-ax-bg-accent-soft rounded-md p-4"}>{children}</div>
);
