import {ReactNode, useState} from "react";
import {DatePicker, Radio, RadioGroup, Stack, TextField, useDatepicker} from "@navikt/ds-react";

export const PublishDatepicker = ({
    legend,
    onDateChange,
}: {
    legend: ReactNode;
    onDateChange: (date: Date | null) => void;
}) => {
    const [showPicker, setShowPicker] = useState<boolean>(false);
    const [_, setPickerDate] = useState<Date | null>(null);
    const {datepickerProps, inputProps} = useDatepicker({
        fromDate: new Date(),
        defaultSelected: new Date(),
        onDateChange: (date) => setDate(date ?? null),
    });

    const setTime = (time: string) => {
        if (!time.length) return;
        const [hours, minutes] = time.split(":");
        setPickerDate((date) => {
            if (!date) return null;
            const update = new Date(date);
            update.setHours(Number(hours));
            update.setMinutes(Number(minutes));
            onDateChange(update);

            return update;
        });
    };

    const setDate = (newDate: Date | null) => {
        if (!newDate) return null;

        setPickerDate((date) => {
            if (!date) return newDate;
            const update = new Date(date);

            update.setDate(newDate.getDate());
            update.setMonth(newDate.getMonth());
            update.setFullYear(newDate.getFullYear());
            onDateChange(update);
            return update;
        });
    };

    return (
        <div>
            <RadioGroup
                legend={legend}
                defaultValue={"false"}
                onChange={(value) => {
                    if (value === "false") onDateChange(null);
                    setShowPicker(value === "true");
                }}
            >
                <Stack gap={"0 6"} align={"end"}>
                    <Radio value={"false"}>Nei</Radio>
                    <Radio value={"true"}>Ja</Radio>
                    <Stack gap={"0 6"}>
                        <DatePicker {...datepickerProps}>
                            <DatePicker.Input
                                disabled={!showPicker}
                                {...inputProps}
                                label=""
                                className={"!flex !items-center !gap-4"}
                            />
                        </DatePicker>
                        <TextField
                            disabled={!showPicker}
                            label={"kl:"}
                            type={"time"}
                            defaultValue={"00:00"}
                            className={"!flex !items-center !gap-4"}
                            onChange={({target: {value}}) => setTime(value)}
                        />
                    </Stack>
                </Stack>
            </RadioGroup>
        </div>
    );
};
