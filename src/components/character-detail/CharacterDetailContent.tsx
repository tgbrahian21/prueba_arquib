"use client";

import { Alert, Avatar, Descriptions, Flex, Tag, Typography } from "antd";
import type { CharacterDetail } from "@/lib/characters/character-detail";
import { formatGender, formatValue, getInitials, isKnown } from "@/lib/characters/format";
import { FilmList } from "./FilmList";

type CharacterDetailContentProps = {
  detail: CharacterDetail;
};

export function CharacterDetailContent({ detail }: CharacterDetailContentProps) {
  const { character, films } = detail;

  // Solo mostramos los datos que el API realmente trae (puede no traer ninguno).
  const items = [
    { key: "birthYear", label: "Año de nacimiento", value: character.birthYear },
    { key: "gender", label: "Género", value: character.gender, format: formatGender },
    { key: "height", label: "Altura", value: character.height, unit: "cm" },
    { key: "mass", label: "Peso", value: character.mass, unit: "kg" },
    { key: "hair", label: "Cabello", value: character.hairColor },
    { key: "skin", label: "Piel", value: character.skinColor },
    { key: "eyes", label: "Ojos", value: character.eyeColor },
    { key: "homeworld", label: "Planeta natal", value: character.homeworld?.name },
    { key: "species", label: "Especie", value: character.species?.name },
  ]
    .filter((item) => isKnown(item.value))
    .map(({ key, label, value, unit, format }) => ({
      key,
      label,
      children: format ? format(String(value)) : formatValue(value, unit),
    }));

  return (
    <Flex vertical gap={28}>
      <Flex align="center" gap={16}>
        <Avatar
          size={64}
          aria-hidden="true"
          style={{ background: "#1d2133", color: "#ffe81f", fontWeight: 700, flexShrink: 0 }}
        >
          {getInitials(character.name)}
        </Avatar>
        <Flex vertical gap={6}>
          <Typography.Text type="secondary">
            {films.length > 0
              ? `Aparece en ${films.length} ${films.length === 1 ? "película" : "películas"}`
              : "Sin películas registradas"}
          </Typography.Text>
          <Flex wrap gap={6}>
            {isKnown(character.gender) && <Tag>{formatGender(character.gender)}</Tag>}
            {isKnown(character.species?.name) && <Tag color="blue">{character.species?.name}</Tag>}
            {isKnown(character.homeworld?.name) && (
              <Tag color="purple">{character.homeworld?.name}</Tag>
            )}
          </Flex>
        </Flex>
      </Flex>

      <section aria-labelledby="datos-titulo">
        <Typography.Title level={3} id="datos-titulo" style={{ fontSize: "1.1rem" }}>
          Datos generales
        </Typography.Title>
        {items.length > 0 ? (
          <Descriptions bordered size="small" column={{ xs: 1, sm: 2 }} items={items} />
        ) : (
          <Alert
            type="info"
            showIcon
            title="El API no incluye datos biográficos de este personaje."
            description="Solo publica su nombre y las películas en las que aparece."
          />
        )}
      </section>

      <section aria-labelledby="peliculas-titulo">
        <Typography.Title level={3} id="peliculas-titulo" style={{ fontSize: "1.1rem" }}>
          Películas ({films.length})
        </Typography.Title>
        <FilmList films={films} />
      </section>
    </Flex>
  );
}
