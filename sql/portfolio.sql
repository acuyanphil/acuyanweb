-- Portfolio Database Schema
-- Save this file inside: sql/portfolio.sql

CREATE TABLE IF NOT EXISTS site_settings (
    id INT PRIMARY KEY DEFAULT 1,
    full_name VARCHAR(120) NOT NULL,
    logo_initials VARCHAR(10),
    logo_text VARCHAR(60),
    cv_path VARCHAR(255),
    footer_text VARCHAR(255),
    nav_about VARCHAR(40) DEFAULT 'About',
    nav_projects VARCHAR(40) DEFAULT 'Projects',
    nav_certs VARCHAR(40) DEFAULT 'Certifications',
    nav_contact VARCHAR(40) DEFAULT 'Contact'
);

CREATE TABLE IF NOT EXISTS home_content (
    id INT PRIMARY KEY DEFAULT 1,
    eyebrow VARCHAR(80),
    title VARCHAR(150),
    intro_text TEXT,
    photo_path VARCHAR(255),
    cta_primary VARCHAR(60) DEFAULT 'View Projects',
    cta_secondary VARCHAR(60) DEFAULT 'Download CV'
);

CREATE TABLE IF NOT EXISTS home_facts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    icon VARCHAR(60),
    title VARCHAR(100),
    description VARCHAR(255),
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS education (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150),
    place VARCHAR(150),
    period VARCHAR(80),
    points_json TEXT,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experience (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role VARCHAR(150),
    place VARCHAR(150),
    period VARCHAR(80),
    points_json TEXT,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skill_groups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    icon VARCHAR(60),
    title VARCHAR(100),
    items_json TEXT,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150),
    type VARCHAR(20) DEFAULT 'web',
    icon VARCHAR(60),
    badge VARCHAR(40),
    description TEXT,
    tags_json TEXT,
    link VARCHAR(255),
    image_path VARCHAR(255),
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150),
    issuer VARCHAR(120),
    year VARCHAR(20),
    badge VARCHAR(40),
    icon VARCHAR(60),
    description TEXT,
    link VARCHAR(255),
    image_path VARCHAR(255),
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS contact_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    icon VARCHAR(60),
    label VARCHAR(60),
    value VARCHAR(255),
    link VARCHAR(255),
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS media_assets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    file_name VARCHAR(255),
    file_type VARCHAR(20),
    folder_path VARCHAR(255),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Starter Data
INSERT INTO site_settings (id, full_name, logo_initials, logo_text, cv_path, footer_text, nav_about, nav_projects, nav_certs, nav_contact)
VALUES (1, 'Prince Philip Acuyan', 'PA', 'Acuyan', 'pdf/Acuyan_CV.pdf', '© 2026 P. Acuyan Portfolio', 'About', 'Projects', 'Certifications', 'Contact');

INSERT INTO home_content (id, eyebrow, title, intro_text, photo_path, cta_primary, cta_secondary)
VALUES (1, 'Greetings!', 'I''m Prince Philip Acuyan.', 'Motivated and tech-savvy Information Technology student at Southland College with a strong foundation in software development and digital systems. Seeking a position in technical support, virtual assistance, or freelancing to apply analytical skills and provide high-quality service while gaining professional experience.', 'images/profpic.png', 'View Projects', 'Download CV');

git add .
git commit -m "Add initial database schema"
git push
