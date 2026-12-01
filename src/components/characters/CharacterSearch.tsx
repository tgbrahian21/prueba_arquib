"use client";

import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";

type CharacterSearchProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export function CharacterSearch({ value, onChange, className }: CharacterSearchProps) {
  return (
    <div className={className} role="search">
      <label htmlFor="buscar-personaje" className="visually-hidden">
        Buscar personaje por nombre
      </label>
      <Input
        id="buscar-personaje"
        size="large"
        allowClear
        placeholder="Buscar por nombre (ej. Skywalker)"
        prefix={<SearchOutlined aria-hidden="true" />}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
    </div>
  );
}
