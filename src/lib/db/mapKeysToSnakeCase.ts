/**
 * Converts a string from camelCase to snake_case.
 */
const toSnakeCase = (str: string): string => str.replace(/([A-Z])/g, "_$1").toLowerCase();

/**
 * Utility type to convert string literals from camelCase to snake_case.
 */
type SnakeCase<S extends string> = S extends `${infer T}${infer U}`
    ? `${T extends Capitalize<T> ? "_" : ""}${Lowercase<T>}${SnakeCase<U>}`
    : S;

/**
 * Generalized function to map an object's keys from camelCase to snake_case.
 */
export const mapKeysToSnakeCase = <T extends Record<string, any>>(
    obj: T
): {[K in keyof T as SnakeCase<K & string>]: T[K]} => {
    return Object.keys(obj).reduce(
        (result, key) => {
            const snakeCaseKey = toSnakeCase(key) as SnakeCase<keyof T & string>;
            result[snakeCaseKey] = obj[key];
            return result;
        },
        {} as {[K in keyof T as SnakeCase<K & string>]: T[K]}
    );
};
