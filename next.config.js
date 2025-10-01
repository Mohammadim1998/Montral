const isDev = process.env.NODE_ENV === 'development'
const path = require('path')
const withPWA = require('next-pwa')({
    dest: 'public',
    register: true,
    skipWaiting: true,
    disable: isDev,
    buildExcludes: [
        /\.map$/, // exclude map files
        /_next\/app-build-manifest\.json$/, // exclude app-build-manifest to avoid 404
        /_next\/static\/.*/, // optional: exclude other static files if needed
    ],
})

module.exports = withPWA({
    reactStrictMode: !isDev,
    swcMinify: !isDev,
    compiler: {},
    typescript: { ignoreBuildErrors: isDev },
    eslint: { ignoreDuringBuilds: isDev },
    compress: !isDev,
    poweredByHeader: !isDev,
    experimental: {
        proxyTimeout: 6000000,
        esmExternals: 'loose',
        webpackMemoryOptimizations: !isDev,
        serverActions: !isDev,
        runtime: 'nodejs',
        ...(isDev
            ? {
                  swcPlugins: [],
                  serverComponentsExternalPackages: [],
              }
            : {}),
    },
    webpack(config, { dev, isServer }) {
        if (dev) {
            config.cache = false
        }

        if (!isServer) {
            config.experiments = { asyncWebAssembly: true, layers: true }
            config.resolve.alias['@src'] = path.join(__dirname, 'src')
        }

        return config
    },
})

// Old Config //
// Old Config //
// Old Config //
// Old Config //
// Old Config //
// Old Config //
// Old Config //
// Old Config //
// Old Config //

// const path = require('path')
// const isDev = process.env.NODE_ENV === 'development'

// const nextConfig = {
//     // async rewrites() {
//     //     return [
//     //         {
//     //             source: '/fa/blog/:path*/',
//     //             destination: 'https://blog.biitifo.com/:path*/',
//     //         },
//     //     ]
//     // },

//     reactStrictMode: isDev ? false : true,
//     swcMinify: isDev ? false : true,
//     compiler: {
//         // removeConsole: isDev,
//     },
//     typescript: {
//         ignoreBuildErrors: isDev ? true : false,
//     },
//     eslint: {
//         ignoreDuringBuilds: isDev ? true : false,
//     },
//     compress: isDev ? false : true,
//     poweredByHeader: isDev ? false : true,
//     experimental: {
//         proxyTimeout: 6000000,
//         esmExternals: 'loose',
//         webpackMemoryOptimizations: isDev ? false : true,
//         serverActions: isDev ? false : true,
//         ...(isDev
//             ? {
//                   swcPlugins: [],
//                   serverComponentsExternalPackages: [],
//                   runtime: 'nodejs',
//               }
//             : {}),
//     },
//     webpack(config, { dev, isServer }) {
//         if (dev) {
//             config.cache = isDev ? false : true
//         }

//         if (!isServer) {
//             config.experiments = { asyncWebAssembly: true, layers: true }
//         }

//         return config
//     },

//     webpack: (config) => {
//         config.resolve.alias['@src'] = path.join(__dirname, 'src')
//         return config
//     },
// }

// module.exports = async () => {
//     return nextConfig
// }
