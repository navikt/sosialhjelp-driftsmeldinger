import {createSwaggerSpec} from "next-swagger-doc";

export const getApiDocs = async () =>
    createSwaggerSpec({
        apiFolder: "src/app/api",
        schemaFolders: ["src/lib/types"],
        definition: {
            openapi: "3.0.0",
            info: {
                title: "Sosialhjelp driftsmeldinger",
                version: "1.0",
            },
        },
    });
