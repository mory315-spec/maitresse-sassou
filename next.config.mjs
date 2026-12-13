/** @type {import('next').NextConfig} */
const nextConfig = {
  // Par défaut, Next.js refuse les envois de plus de 1 Mo : les photos restaient bloquées sur « Envoi… ».
  experimental: { serverActions: { bodySizeLimit: '10mb' } },
};
export default nextConfig;
