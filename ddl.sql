-- Create the main database
CREATE DATABASE faculty_portal;

-- Use the database
USE faculty_portal;

-- Table for faculty members (for login and basic info)
CREATE TABLE faculties (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- This will store a hashed password
    department VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for publications
CREATE TABLE publications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_id INT NOT NULL,
    title TEXT NOT NULL,
    authors TEXT NOT NULL,
    journal_name VARCHAR(255),
    publication_year YEAR,
    doi VARCHAR(255),
    FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE CASCADE
);

-- Table for projects
CREATE TABLE projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_id INT NOT NULL,
    title TEXT NOT NULL,
    funding_agency VARCHAR(255),
    amount DECIMAL(15, 2),
    start_date DATE,
    end_date DATE,
    status ENUM('Ongoing', 'Completed'),
    FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE CASCADE
);

-- Table for conferences
CREATE TABLE conferences (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_id INT NOT NULL,
    conference_name TEXT NOT NULL,
    paper_title TEXT,
    location VARCHAR(255),
    conference_date DATE,
    FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE CASCADE
);

-- Table for workshops
CREATE TABLE workshops (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_id INT NOT NULL,
    title TEXT NOT NULL,
    role ENUM('Attended', 'Organized', 'Conducted'),
    organizer VARCHAR(255),
    location VARCHAR(255),
    workshop_date DATE,
    FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE CASCADE
);