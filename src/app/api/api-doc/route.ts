import {getApiDocs} from "@/lib/openapi";
import {NextResponse} from "next/server";

export async function GET(_request: Request) {
    return NextResponse.json(await getApiDocs());
}
