import {useState} from "react";
import {DatePicker, Stack, TextField, useDatepicker} from "@navikt/ds-react";

export const TimestampPicker = ({
    disabled,
    onDateChange,
}: {
    disabled?: boolean;
    onDateChange: (date: Date | null) => void;
}) => {
    const [date, setPickerDate] = useState<Date>(new Date());
    const {datepickerProps, inputProps} = useDatepicker({
        fromDate: new Date(),
        defaultSelected: date,
        onDateChange: (date) => setDate(date ?? null),
    });
    const setTime = (time: string) => {
        if (!time.length) return;
        const [hours, minutes] = time.split(":");
        setPickerDate((date) => {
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
            const update = new Date(date);

            update.setDate(newDate.getDate());
            update.setMonth(newDate.getMonth());
            update.setFullYear(newDate.getFullYear());
            onDateChange(update);
            return update;
        });
    };
    return (
        <Stack gap={"space-0 space-6"}>
            <DatePicker {...datepickerProps}>
                <DatePicker.Input disabled={disabled} {...inputProps} label={<></>} className={"flex! items-center!"} />
            </DatePicker>
            <TextField
                disabled={disabled}
                label={"kl:"}
                type={"time"}
                defaultValue={`${new Date().getHours()}:${new Date().getMinutes()}`}
                className={"flex! items-center! gap-4!"}
                onChange={({target: {value}}) => setTime(value)}
            />
        </Stack>
    );
};
