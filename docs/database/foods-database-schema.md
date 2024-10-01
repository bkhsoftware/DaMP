-- Create the Foods table
CREATE TABLE Foods (
    id SERIAL PRIMARY KEY,
    fdc_id INTEGER UNIQUE,
    description TEXT NOT NULL,
    food_category TEXT,
    data_type TEXT,
    publication_date DATE,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the Categories table
CREATE TABLE Categories (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    description TEXT
);

-- Create a junction table for Food-Category relationship (many-to-many)
CREATE TABLE Food_Categories (
    food_id INTEGER REFERENCES Foods(id),
    category_id INTEGER REFERENCES Categories(id),
    PRIMARY KEY (food_id, category_id)
);

-- Create the Nutrients table
CREATE TABLE Nutrients (
    id SERIAL PRIMARY KEY,
    food_id INTEGER REFERENCES Foods(id),
    nutrient_id INTEGER,
    nutrient_name TEXT NOT NULL,
    nutrient_value REAL,
    unit_name TEXT,
    UNIQUE (food_id, nutrient_id)
);

-- Add indexes for frequently queried columns
CREATE INDEX idx_foods_description ON Foods(description);
CREATE INDEX idx_foods_category ON Foods(food_category);
CREATE INDEX idx_nutrients_food_id ON Nutrients(food_id);
