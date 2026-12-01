import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // antd 6 publica ESM; transpilarlo evita problemas al hacer SSR de sus componentes.
  transpilePackages: ["antd", "@ant-design/icons"],
};

export default nextConfig;
