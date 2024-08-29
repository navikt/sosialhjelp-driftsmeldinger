import {format} from "date-fns";
import {nb as locale} from "date-fns/locale";

export const formatDate = (date: Date) => format(date, "Pp", {locale});