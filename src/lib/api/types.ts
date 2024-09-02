/**
 * @swagger
 * components:
 *   schemas:
 *     Driftsmelding:
 *       type: object
 *       required:
 *         - id
 *         - text
 *         - severity
 *         - createdAt
 *         - visibleInSoknad
 *         - visibleInInnsyn
 *         - visibleInModia
 *       properties:
 *         id:
 *           type: integer
 *         severity:
 *           $ref: '#/components/schemas/Severity'
 *         text:
 *           description: Teksten som skal vises i driftsmeldingen, i Markdown-format
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         expiresAt:
 *           type: string
 *           format: date-time
 *           description: Driftsmeldingen utløper (blir usynlig) etter dato
 *         publishedAt:
 *           type: string
 *           format: date-time
 *           description: Driftsmeldingen blir først synlig etter dato
 *         visibleInSoknad:
 *           description: Driftsmeldingen skal vises i søknad
 *           type: boolean
 *         visibleInInnsyn:
 *           description: Driftsmeldingen skal vises i innsyn
 *           type: boolean
 *         visibleInModia:
 *           description: Driftsmeldingen skal vises i modia
 *           type: boolean
 *       example:
 *         id: 1
 *         severity: info
 *         text: "Dette er en driftsmelding"
 *         createdAt: "2021-09-01T12:00:00Z"
 *         expiresAt: "2022-09-01T12:00:00Z"
 *         visibleInSoknad: true
 *         visibleInInnsyn: true
 *         visibleInModia: true
 */
export type Driftsmelding = {
    id: number;
    severity: Severity;
    text: string;
    createdAt: Date;
    visibleInSoknad: boolean;
    visibleInInnsyn: boolean;
    visibleInModia: boolean;
    expiresAt: Date | null;
    publishAt: Date | null;
};

export type Template = {
    id: number;
    title: string;
    text: string;
};

/**
 * @swagger
 * components:
 *   schemas:
 *     Severity:
 *       description: Hvordan driftsmeldingen skal vises; samsvarer med Aksel sin Alert-komponent
 *       type: string
 *       enum: [info, success, error, warning]
 *       example: info
 */
export const Severity = ["info", "success", "error", "warning"] as const;
export type Severity = (typeof Severity)[number];

export type NewEntry<T> = Omit<T, "id" | "createdAt">;
export const Audience = ["soknad", "innsyn", "modia"] as const;
export type Audience = (typeof Audience)[number];
