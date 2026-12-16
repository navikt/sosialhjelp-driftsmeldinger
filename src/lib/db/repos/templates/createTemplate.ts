"use server";

import {Template, NewEntry} from "@/lib/api/types";
import {database} from "@/lib/db/database";
import {requireAdmin} from "@/lib/auth";

const DUPLICATE_TITLE = "meldingsmal_title_unique";
const TITLE_TOO_SHORT = "meldingsmal_title_check";

const textEncoder = new TextEncoder();

export type InsertSuccess = {status: "success"; id: number};
export type UpdateSuccess = {status: "success"};
export type ServerActionError = {status: "error"; message: string};

export const createTemplate = async (template: NewEntry<Template>): Promise<InsertSuccess | ServerActionError> => {
    await requireAdmin();
    try {
        // Av en eller annen grunn må jeg manuelt konvertere UTF-16 som kommer inn til UTF-8.
        const encoded = {
            ...template,
            text: textEncoder.encode(template.text),
            title: textEncoder.encode(template.title),
        };

        const [{id}] = await database("meldingsmal")
            .insert(encoded as unknown as NewEntry<Template>)
            .returning("id");
        return {status: "success", id};
    } catch (e: any) {
        if (e.constraint === DUPLICATE_TITLE)
            return {status: "error", message: "En mal med denne tittelen finnes allerede."};
        if (e.constraint === TITLE_TOO_SHORT) return {status: "error", message: "Tittelen kan ikke være blank."};

        throw e;
    }
};
