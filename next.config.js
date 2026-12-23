/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // AWS Amplify Hosting (`npm run build:amplify`) uses its deployment adapter; Vercel builds skip it.
    ...(process.env.DEPLOY_TARGET === "amplify"
        ? { adapterPath: require.resolve("@aws-amplifygen3/adapter-nextjs") }
        : {}),
};

module.exports = nextConfig;
