/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // il gestionale web dei rivenditori è diventato Ora (dicembre 2026)
      { source: "/lavori/gestionale-orologi", destination: "/lavori/ora", permanent: true },
    ];
  },
};

export default nextConfig;
