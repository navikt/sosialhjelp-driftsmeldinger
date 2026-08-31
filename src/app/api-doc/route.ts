import { ApiReference } from "@scalar/nextjs-api-reference";
import { getApiDocs } from "@/lib/api/openapi";

export const dynamic = "force-dynamic";

export async function GET() {
    const spec = await getApiDocs();
    return ApiReference({ content: spec })();
}
