"use client";

import { Flex, Skeleton } from "antd";

export function CharacterDetailSkeleton() {
  return (
    <Flex vertical gap={24} role="status" aria-label="Cargando detalle del personaje" aria-busy="true">
      <Skeleton avatar={{ size: 64 }} active paragraph={{ rows: 1 }} />
      <Skeleton active paragraph={{ rows: 4 }} />
      <Skeleton active paragraph={{ rows: 3 }} />
      <Skeleton active paragraph={{ rows: 3 }} />
    </Flex>
  );
}
