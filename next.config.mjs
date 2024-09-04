export const BASE_PATH = "/sosialhjelp/driftsmeldinger";

/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: ['knex'],
    },
    basePath: BASE_PATH,
    swcMinify: false,
};

export default nextConfig;
