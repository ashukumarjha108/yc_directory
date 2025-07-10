// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   experimental: {
//     allowedDevOrigins: ['192.168.137.111', 'localhost'],
//   },
// }

// module.exports = nextConfig

export default {
  experimental: {
    serverActions: true,
  },
  async headers() {
    return [
      {
        source: "/api/(.*)",
        headers: [
          {
            key: "Access-Control-Allow-Credentials",
            value: "true",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "http://localhost:3000",
          },
        ],
      },
    ];
  },
};
