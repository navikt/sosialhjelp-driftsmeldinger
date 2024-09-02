/** Sorry about this gobbledygook, but this is a pretty useful trick to map types from snake_case to camelCase. */

/**
 * Converts a string from snake_case to camelCase.
 */
const toCamelCase = (str: string): string => str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());

/**
 * Utility type party trick to convert snake_case into camelCase.
 */
type CamelCase<snake_case_object extends string> = snake_case_object extends `${infer T}_${infer U}`
    ? `${T}${Capitalize<CamelCase<U>>}`
    : snake_case_object;

/**
 * Generalized function to map an object's keys from snake_case to camelCase.
 * Generally useful for mapping the postgres tables defined in dbTypes.ts,
 * into the TypeScript/API side objects defined in src/lib/api/types.ts.
 */
export const mapKeysToCamelCase = <T extends Record<string, any>>(
    obj: T
): {[K in keyof T as CamelCase<K & string>]: T[K]} => {
    return Object.keys(obj).reduce(
        (result, key) => {
            const camelCaseKey = toCamelCase(key) as CamelCase<keyof T & string>;
            result[camelCaseKey] = obj[key];
            return result;
        },
        {} as {[K in keyof T as CamelCase<K & string>]: T[K]}
    );
};
