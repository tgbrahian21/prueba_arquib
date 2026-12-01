"use client";

import { ArrowRightOutlined } from "@ant-design/icons";
import { Avatar, Button, Card, Tag, Typography } from "antd";
import type { CharacterSummaryFragment } from "@/gql/graphql";
import { formatGender, getInitials, isKnown } from "@/lib/characters/format";
import styles from "./CharacterCard.module.css";

type CharacterCardProps = {
  character: CharacterSummaryFragment;
  onSelect: (id: string) => void;
};

export function CharacterCard({ character, onSelect }: CharacterCardProps) {
  const name = character.name ?? "Personaje sin nombre";

  return (
    <Card className={styles.card} styles={{ body: { height: "100%" } }}>
      <article className={styles.content} aria-label={name}>
        <div className={styles.top}>
          {/* Avatar decorativo: el nombre ya está en el encabezado. */}
          <Avatar size={48} className={styles.avatar} aria-hidden="true">
            {getInitials(character.name)}
          </Avatar>
          <div className={styles.heading}>
            <Typography.Title level={3} className={styles.name}>
              {name}
            </Typography.Title>
            {/* El API publicado puede no traer estos datos: solo se muestran si existen. */}
            {isKnown(character.birthYear) && (
              <Typography.Text type="secondary">Nacimiento: {character.birthYear}</Typography.Text>
            )}
          </div>
        </div>

        {(isKnown(character.gender) || isKnown(character.species?.name)) && (
          <div className={styles.tags}>
            {isKnown(character.gender) && <Tag>{formatGender(character.gender)}</Tag>}
            {isKnown(character.species?.name) && (
              <Tag color="blue">{character.species?.name}</Tag>
            )}
          </div>
        )}

        <Button
          color="primary"
          variant="outlined"
          block
          className={styles.cta}
          onClick={() => onSelect(character.id)}
          aria-label={`Ver detalle de ${name}`}
        >
          Ver detalle <ArrowRightOutlined aria-hidden="true" />
        </Button>
      </article>
    </Card>
  );
}
