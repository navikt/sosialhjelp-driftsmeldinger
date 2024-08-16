/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: ['knex'],
    },
    basePath: '/sosialhjelp/driftsmeldinger'
};

export default nextConfig;
