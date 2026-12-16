"use server";

import {Driftsmelding} from "@/lib/api/types";
import {database} from "@/lib/db/database";
import {UpdateSuccess} from "@/lib/db/repos/templates/createTemplate";
import {requireAdmin} from "@/lib/auth";

const encoder = new TextEncoder();

export const updateDriftsmeldingById = async (
    id: Driftsmelding["id"],
    data: Partial<Driftsmelding>
): Promise<UpdateSuccess> => {
    await requireAdmin();
    // Av en eller annen grunn må jeg manuelt konvertere UTF-16 som kommer inn til UTF-8.
    const encoded = {...data, text: encoder.encode(data.text)};

    await database("driftsmelding")
        .where({id})
        .update(encoded as unknown as Driftsmelding);

    return {status: "success"};
};
