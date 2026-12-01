"use client";

import { App, ConfigProvider } from "antd";
import esES from "antd/locale/es_ES";
import type { ReactNode } from "react";
import { appTheme } from "./theme";

export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider theme={appTheme} locale={esES}>
      <App>{children}</App>
    </ConfigProvider>
  );
}
