-- Create the database
-- CREATE DATABASE ebook_management;

-- Connect to the database and create tables
CREATE TABLE IF NOT EXISTS books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description TEXT,
    cover_url TEXT,
    file_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO books (title, author, description) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 'A story of decadence and excess.'),
('1984', 'George Orwell', 'A dystopian social science fiction novel.'),
('To Kill a Mockingbird', 'Harper Lee', 'A novel about the injustice of race and class.');
