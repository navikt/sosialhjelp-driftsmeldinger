import { NextResponse } from "next/server";
import { fetchDriftsmeldinger } from "@/lib/db/repos/messages/fetchDriftsmeldinger";
import { createDriftsmelding } from "@/lib/db/repos/messages/createDriftsmelding";

export async function GET(request: Request) {
  return NextResponse.json(await fetchDriftsmeldinger());
}

export async function POST(request: Request) {
  const driftsmelding = await request.json();
  return NextResponse.json(await createDriftsmelding(driftsmelding));
}
