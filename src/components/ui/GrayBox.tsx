import {ReactNode} from "react";

export const GrayBox = ({children}: {children: ReactNode}) => (
    <div className={"bg-(--driftsmeldinger-bakgrunn) rounded-md p-4"}>{children}</div>
);
