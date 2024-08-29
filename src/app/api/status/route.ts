import {NextResponse} from "next/server";
import {fetchActiveDriftsmeldinger} from "@/lib/db/repos/messages/fetchActiveDriftsmeldinger";

export const dynamic = "force-dynamic";

/**
 * @swagger
 * /api/status:
 *    get:
 *      description: Hent liste med aktive driftsmeldinger
 *      responses:
 *        200:
 *          description: En liste av aktive driftsmeldinger
 *          content:
 *            application/json:
 *              schema:
 *                type: array
 *                items:
 *                  $ref: '#/components/schemas/Driftsmelding'
 *
 */
export async function GET(_request: Request) {
    return NextResponse.json(await fetchActiveDriftsmeldinger());
}
