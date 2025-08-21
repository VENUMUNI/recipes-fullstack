-- Create database
CREATE DATABASE recipes_assessment;

-- Switch to database
USE recipes_assessment;

-- Create table
CREATE TABLE recipe (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cuisine VARCHAR(255),
    title VARCHAR(500),
    rating FLOAT,
    prep_time INT,
    cook_time INT,
    total_time INT,
    description TEXT,
    nutrients TEXT,
    serves VARCHAR(255)
);
