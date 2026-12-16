"use server";

import {Template} from "@/lib/api/types";
import {database} from "@/lib/db/database";
import {UpdateSuccess} from "@/lib/db/repos/templates/createTemplate";
import {requireAdmin} from "@/lib/auth";

const encoder = new TextEncoder();

export const updateTemplateById = async (id: Template["id"], data: Partial<Template>): Promise<UpdateSuccess> => {
    await requireAdmin();
    // Av en eller annen grunn må jeg manuelt konvertere UTF-16 som kommer inn til UTF-8.
    const encoded = {...data, text: encoder.encode(data.text), title: encoder.encode(data.title)};

    await database("meldingsmal")
        .where({id})
        .update(encoded as unknown as Template);

    return {status: "success"};
};
