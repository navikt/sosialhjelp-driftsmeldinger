export const BASE_PATH = "/sosialhjelp/driftsmeldinger";

/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ["knex"],
    basePath: BASE_PATH,
};

export default nextConfig;
