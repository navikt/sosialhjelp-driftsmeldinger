import {Dispatch, ReactNode, SetStateAction, useState} from "react";
import {Checkbox, HStack, Label} from "@navikt/ds-react";
import {TimestampPicker} from "@/components/ui/TimestampPicker";

export const PublishDatepicker = ({
    legend,
    onDateChange,
}: {
    legend: ReactNode;
    onDateChange: Dispatch<SetStateAction<Date | null>>;
}) => {
    const [showPicker, setShowPicker] = useState<boolean>(false);

    return (
        <HStack justify={"space-between"} align={"end"}>
            <Checkbox
                onChange={({target: {checked}}) => {
                    onDateChange(checked ? new Date() : null);
                    setShowPicker(checked);
                }}
            >
                <Label>{legend}</Label>
            </Checkbox>
            <TimestampPicker disabled={!showPicker} onDateChange={onDateChange} />
        </HStack>
    );
};
