import { ReactNode } from "react";

export const Subheading = ({ children }: { children: ReactNode }) => (
  <h2 className={"text-md font-bold pb-2"}>{children}</h2>
);
