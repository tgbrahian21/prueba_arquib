"use client";

import { ReloadOutlined } from "@ant-design/icons";
import { Button, Result } from "antd";

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry: () => void;
  retrying?: boolean;
};

/** Estado de error reutilizable con acción de reintentar. */
export function ErrorState({
  title = "No pudimos cargar la información",
  description = "Revisa tu conexión o inténtalo de nuevo en unos segundos.",
  onRetry,
  retrying = false,
}: ErrorStateProps) {
  return (
    <div role="alert">
      <Result
        status="error"
        title={title}
        subTitle={description}
        extra={
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={onRetry}
            loading={retrying}
          >
            Reintentar
          </Button>
        }
      />
    </div>
  );
}
