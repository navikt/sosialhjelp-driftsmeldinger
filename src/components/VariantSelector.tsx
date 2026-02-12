import {AlertProps, BodyShort, HStack, Label, Tag, TagProps} from "@navikt/ds-react";
import cx from "classnames";
import React from "react";
import {
    CheckmarkCircleFillIcon,
    ExclamationmarkTriangleFillIcon,
    InformationSquareFillIcon,
    XMarkOctagonIcon,
} from "@navikt/aksel-icons";

type Variant = AlertProps["variant"];
const Variants = ["info", "success", "error", "warning"] as const;

const alertVariantToTagStatus: Record<Variant, TagProps["variant"]> = {
    info: "info-moderate",
    success: "success-moderate",
    error: "error-moderate",
    warning: "warning-moderate",
};

const alertVariantToTagIcon: Record<Variant, TagProps["icon"]> = {
    info: <InformationSquareFillIcon className="text-ax-bg-info-strong" aria-hidden />,
    success: <CheckmarkCircleFillIcon className="text-ax-bg-success-strong" />,
    error: <XMarkOctagonIcon className="text-ax-bg-error-strong" />,
    warning: <ExclamationmarkTriangleFillIcon className="text-ax-bg-warning-strong" />,
};

export const VariantSelector = ({variant, setVariant}: {variant: Variant; setVariant: (variant: Variant) => void}) => (
    <HStack wrap={false} align={"center"}>
        <Label className={"w-24"}>Variant:</Label>
        <HStack gap="space-2" justify="space-between">
            {Variants.map((variantOption) => (
                <Tag
                    size="medium"
                    variant={alertVariantToTagStatus[variantOption]}
                    key={variantOption}
                    icon={alertVariantToTagIcon[variantOption]}
                    onClick={() => setVariant(variantOption)}
                    className={cx("cursor-pointer", {
                        "border-black border-2": variantOption === variant,
                    })}
                >
                    <BodyShort weight={variantOption === variant ? "semibold" : "regular"}>{variantOption}</BodyShort>
                </Tag>
            ))}
        </HStack>
    </HStack>
);
