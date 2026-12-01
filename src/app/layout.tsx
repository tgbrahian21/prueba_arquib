import { AntdRegistry } from "@ant-design/nextjs-registry";
import type { Metadata } from "next";
import { ApolloWrapper } from "@/lib/apollo/ApolloWrapper";
import { AntdProvider } from "@/theme/AntdProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Star Wars · Personajes",
  description:
    "Explora los personajes de Star Wars, las películas en las que aparecen, sus directores y planetas.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {/* AntdRegistry extrae los estilos de antd durante el SSR (sin parpadeo). */}
        <AntdRegistry>
          <AntdProvider>
            <ApolloWrapper>{children}</ApolloWrapper>
          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
