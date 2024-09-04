import {NextResponse} from "next/server";
import type {NextRequest} from "next/server";

export default async function middleware(request: NextRequest) {
    try {
        const url = new URL(request.url);
        if (url.pathname === "/") {
            url.pathname = "/sosialhjelp/driftsmeldinger";
            return NextResponse.redirect(url);
        }
    } catch (e) {
        console.error("whoopsie-daisy in convenience middleware:", e);
    }

    return NextResponse.next();
}
