-- Lagersaldo för HT Products. Kör en gång mot databasen (psql, Azure Data Studio eller pgAdmin).
CREATE TABLE IF NOT EXISTS inventory_items (
  id          SERIAL PRIMARY KEY,
  name        TEXT        NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  size        TEXT        NOT NULL DEFAULT '' CHECK (char_length(size) <= 40),
  category    TEXT        NOT NULL DEFAULT '' CHECK (char_length(category) <= 60),
  quantity    INTEGER     NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  min_level   INTEGER     NOT NULL DEFAULT 0 CHECK (min_level >= 0),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (name, size)
);
