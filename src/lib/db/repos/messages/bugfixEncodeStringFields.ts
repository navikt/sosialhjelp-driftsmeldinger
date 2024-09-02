import {isDate} from "date-fns";

const encodeUTF8AndCastAsString = (value: string): string => new TextEncoder().encode(value) as unknown as string;

/**
 * Recursively encodes all string fields in an object to UTF-8.
 *
 * @param value An object with un-encoded strings (Javascript's native UTF-16).
 * @returns The object with all string fields recursively encoded as UTF-8 and cast back to string.
 */
const processValue = <T>(value: T): T => {
    if (typeof value === "string") return encodeUTF8AndCastAsString(value) as unknown as T;
    else if (Array.isArray(value)) return value.map((item) => processValue(item)) as unknown as T;
    else if (typeof value === "object" && value !== null && !isDate(value))
        return bugfixEncodeStringFields(value as Record<string, any>) as unknown as T;
    else return value;
};

/**
 * NB: If you're ever here to diagnose corruption of Unicode in driftsmeldinger, this is the likely culprit.
 *
 * At the time of writing, server actions seem to receive UTF-16 which it expects to be UTF-8.
 * UTF-16 is Javascript's internal implementation, but the HTTP transaction
 * While UTF-16 keeps 0x80-0xFF compatible with ISO-8859-1, UTF-8 uses these values as control
 * characters for multibyte sequences, meaning we get decoding errors when characters intended
 * to be interpreted as Latin-1 Supplement (U+0080...U+00FF), collide with UTF-8 control characters.
 *
 * Popular examples of these characters are æøåÆØÅ.
 *
 * This workaround compensates for this bug by encoding all string fields to UTF-8,
 * and then overriding their type as string so TypeScript's none the wiser.
 */
export const bugfixEncodeStringFields = <T extends Record<string, any>>(obj: T): T => {
    const result = {} as T;

    Object.entries(obj).forEach(([key, value]) => ((result as any)[key] = processValue(value)));

    return result;
};
