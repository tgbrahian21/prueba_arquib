"use client";

import { Card, Col, Row, Skeleton } from "antd";

export function CharacterGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-label="Cargando personajes" aria-busy="true">
      <Row gutter={[16, 16]}>
        {Array.from({ length: count }, (_, index) => (
          <Col key={index} xs={24} sm={12} md={8} lg={6}>
            <Card>
              <Skeleton avatar active paragraph={{ rows: 2 }} />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
