/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: ['knex'],
    },
    basePath: '/sosialhjelp/driftsmeldinger',
    swcMinify: false,
};

export default nextConfig;
