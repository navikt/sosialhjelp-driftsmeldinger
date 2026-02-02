import {Alert, AlertProps, HStack, Label} from "@navikt/ds-react";
import cx from "classnames";
import React from "react";

type Variant = AlertProps["variant"];
const Variants = ["info", "success", "error", "warning"] as const;

export const VariantSelector = ({variant, setVariant}: {variant: Variant; setVariant: (variant: Variant) => void}) => (
    <HStack wrap={false} align={"center"}>
        <Label className={"w-24"}>Variant:</Label>
        <HStack gap={"space-2"} justify={"space-between"} flexGrow={"1"}>
            {Variants.map((variantOption) => (
                <div
                    key={variantOption}
                    onClick={() => setVariant(variantOption)}
                    className={cx("border-2 cursor-pointer rounded-md", {
                        "border-black": variantOption == variant,
                    })}
                >
                    <Alert size="small" variant={variantOption}>
                        <span className={cx("font-mono text-sm", {"font-ax-bold": variantOption == variant})}>
                            {variantOption}
                        </span>
                    </Alert>
                </div>
            ))}
        </HStack>
    </HStack>
);
