import {database} from "@/lib/db/database";
import {Driftsmelding} from "@/lib/types/types";

export async function fetchDriftsmeldinger() {
    return database("driftsmelding") as Driftsmelding[];
}
