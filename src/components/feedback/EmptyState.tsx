"use client";

import { Empty } from "antd";
import type { ReactNode } from "react";

type EmptyStateProps = {
  description: ReactNode;
  action?: ReactNode;
};

export function EmptyState({ description, action }: EmptyStateProps) {
  return (
    <div role="status" style={{ padding: "48px 0" }}>
      <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={description}>
        {action}
      </Empty>
    </div>
  );
}
