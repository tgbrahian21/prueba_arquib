"use client";

import { VideoCameraOutlined } from "@ant-design/icons";
import { Card, Flex, Tag, Typography } from "antd";
import type { FilmDetailsFragment } from "@/gql/graphql";
import { formatEpisode, getYear, isPresent } from "@/lib/characters/format";
import styles from "./FilmList.module.css";

type FilmListProps = {
  films: FilmDetailsFragment[];
};

/** Películas del personaje con su director y los planetas como chips. */
export function FilmList({ films }: FilmListProps) {
  if (films.length === 0) {
    return <Typography.Text type="secondary">No aparece en ninguna película.</Typography.Text>;
  }

  const sorted = [...films].sort((a, b) => (a.episodeID ?? 0) - (b.episodeID ?? 0));

  return (
    <ul className={styles.list} aria-label="Películas">
      {sorted.map((film) => {
        const planets = (film.planetConnection?.planets ?? []).filter(isPresent);
        const meta = [formatEpisode(film.episodeID), getYear(film.releaseDate)]
          .filter(isPresent)
          .join(" · ");

        return (
          <li key={film.id}>
            <Card size="small" className={styles.film}>
              <Typography.Text type="secondary" className={styles.meta}>
                {meta}
              </Typography.Text>
              <Typography.Title level={4} className={styles.title}>
                {film.title}
              </Typography.Title>
              <Typography.Paragraph className={styles.director}>
                <VideoCameraOutlined aria-hidden="true" /> Dirigida por{" "}
                <strong>{film.director ?? "Desconocido"}</strong>
              </Typography.Paragraph>

              <Typography.Text type="secondary" className={styles.planetsLabel}>
                Planetas
              </Typography.Text>
              {planets.length > 0 ? (
                <Flex wrap gap={6} role="list" aria-label={`Planetas de ${film.title}`}>
                  {planets.map((planet) => (
                    <Tag key={planet.id} color="gold" role="listitem" className={styles.planet}>
                      {planet.name}
                    </Tag>
                  ))}
                </Flex>
              ) : (
                <Typography.Text type="secondary">Sin planetas registrados.</Typography.Text>
              )}
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
