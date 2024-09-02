import {ReactNode, useState} from "react";
import {Checkbox, HStack, Label} from "@navikt/ds-react";
import {TimestampPicker} from "@/components/ui/TimestampPicker";

export const PublishDatepicker = ({
    legend,
    onDateChange,
}: {
    legend: ReactNode;
    onDateChange: (date: Date | null) => void;
}) => {
    const [showPicker, setShowPicker] = useState<boolean>(false);

    const debugOnDateChange = (date: Date | null) => {
        console.log("Date changed to", date);
        onDateChange(date);
    };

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
            <TimestampPicker disabled={!showPicker} onDateChange={debugOnDateChange} />
        </HStack>
    );
};
