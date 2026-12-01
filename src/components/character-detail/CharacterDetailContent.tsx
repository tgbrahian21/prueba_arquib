"use client";

import { Avatar, Descriptions, Flex, Tag, Typography } from "antd";
import type { CharacterDetailsFragment } from "@/gql/graphql";
import {
  formatGender,
  formatValue,
  getInitials,
  isPresent,
} from "@/lib/characters/format";
import { FilmList } from "./FilmList";

type CharacterDetailContentProps = {
  character: CharacterDetailsFragment;
};

export function CharacterDetailContent({ character }: CharacterDetailContentProps) {
  const films = (character.filmConnection?.films ?? []).filter(isPresent);

  const items = [
    { key: "birthYear", label: "Año de nacimiento", children: formatValue(character.birthYear) },
    { key: "gender", label: "Género", children: formatGender(character.gender) },
    { key: "height", label: "Altura", children: formatValue(character.height, "cm") },
    { key: "mass", label: "Peso", children: formatValue(character.mass, "kg") },
    { key: "hair", label: "Cabello", children: formatValue(character.hairColor) },
    { key: "skin", label: "Piel", children: formatValue(character.skinColor) },
    { key: "eyes", label: "Ojos", children: formatValue(character.eyeColor) },
    { key: "homeworld", label: "Planeta natal", children: formatValue(character.homeworld?.name) },
  ];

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
        <Flex wrap gap={6}>
          <Tag>{formatGender(character.gender)}</Tag>
          {character.species?.name && <Tag color="blue">{character.species.name}</Tag>}
          {character.homeworld?.name && <Tag color="purple">{character.homeworld.name}</Tag>}
        </Flex>
      </Flex>

      <section aria-labelledby="datos-titulo">
        <Typography.Title level={3} id="datos-titulo" style={{ fontSize: "1.1rem" }}>
          Datos generales
        </Typography.Title>
        <Descriptions
          bordered
          size="small"
          column={{ xs: 1, sm: 2 }}
          items={items}
        />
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
