CREATE TABLE IF NOT EXISTS Foods (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS Categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS Nutrients (
    id SERIAL PRIMARY KEY,
    food_id INTEGER REFERENCES Foods(id),
    nutrient_name VARCHAR(255) NOT NULL,
    amount NUMERIC NOT NULL,
    unit VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS food_categories (
    food_id INTEGER REFERENCES Foods(id),
    category_id INTEGER REFERENCES Categories(id),
    PRIMARY KEY (food_id, category_id)
);
