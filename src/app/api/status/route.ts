import {NextResponse} from "next/server";
import {fetchActiveDriftsmeldingerByAudience} from "@/lib/db/repos/messages/fetchActiveDriftsmeldingerByAudience";
import {Audience} from "@/lib/api/types";

// This says to Next.js: Don't try to statically generate this page at build time.
// Otherwise, it tries and fails to connect to the database.
export const dynamic = "force-dynamic";

function validateAudience(audience: string | null): audience is (typeof Audience)[number] {
    if (!audience) return false;
    return (Audience as readonly string[]).includes(audience);
}

/**
 * @swagger
 * /api/status:
 *    get:
 *      description: Hent liste med aktive driftsmeldinger
 *      parameters:
 *        - in: query
 *          name: audience
 *          schema:
 *            type: string
 *            enum: [soknad, innsyn, modia]
 *          required: true
 *          description: Publikum for driftsmeldinger
 *      responses:
 *        200:
 *          description: En liste av aktive driftsmeldinger
 *          content:
 *            application/json:
 *              schema:
 *                type: array
 *                items:
 *                  $ref: '#/components/schemas/Driftsmelding'
 *        400:
 *          description: Ugyldig eller manglende målgruppeparameter
 *
 */
export async function GET(request: Request) {
    const {searchParams} = new URL(request.url);
    const audience = searchParams.get("audience");
    if (!validateAudience(audience)) {
        return NextResponse.json({error: "Ugyldig eller manglende målgruppeparameter"}, {status: 400});
    }
    return NextResponse.json(await fetchActiveDriftsmeldingerByAudience(audience));
}
