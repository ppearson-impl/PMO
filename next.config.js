/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    WORKDAY_API_URL: process.env.WORKDAY_API_URL,
    WORKDAY_CLIENT_ID: process.env.WORKDAY_CLIENT_ID,
    WORKDAY_CLIENT_SECRET: process.env.WORKDAY_CLIENT_SECRET,
  },
}

module.exports = nextConfig
