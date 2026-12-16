"use server";

import {database} from "@/lib/db/database";
import {Driftsmelding, NewEntry} from "@/lib/api/types";
import {bugfixEncodeStringFields} from "@/lib/db/repos/messages/bugfixEncodeStringFields";
import {mapKeysToSnakeCase} from "@/lib/db/mapKeysToSnakeCase";
import {ServerActionError, InsertSuccess} from "@/lib/db/repos/templates/createTemplate";
import {requireAdmin} from "@/lib/auth";

const ONE_VISIBILITY_CHECK_REQUIRED = "at_least_one_visible_check";

export const createDriftsmelding = async (
    driftsmelding: NewEntry<Driftsmelding>
): Promise<InsertSuccess | ServerActionError> => {
    await requireAdmin();
    try {
        const [{id}] = await database("driftsmelding")
            .insert(bugfixEncodeStringFields(mapKeysToSnakeCase(driftsmelding)))
            .returning("id");

        return {status: "success", id};
    } catch (error: any) {
        if (error?.constraint === ONE_VISIBILITY_CHECK_REQUIRED)
            return {status: "error", message: "Meldingen må være synlig i minst én kanal"};
        return {status: "error", message: `Feilmelding fra database: ${error.message}`};
    }
};
