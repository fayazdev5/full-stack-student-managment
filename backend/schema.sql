CREATE DATABASE IF NOT EXISTS student_management;
USE student_management;

CREATE TABLE IF NOT EXISTS students (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  student_code  VARCHAR(20)  NOT NULL UNIQUE,
  first_name    VARCHAR(50)  NOT NULL,
  last_name     VARCHAR(50)  NOT NULL,
  email         VARCHAR(100) NOT NULL UNIQUE,
  phone         VARCHAR(20),
  date_of_birth DATE,
  course        VARCHAR(100),
  year_level    INT          NOT NULL DEFAULT 1,
  gpa           DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  status        ENUM('active','inactive','graduated') NOT NULL DEFAULT 'active',
  created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO students (student_code, first_name, last_name, email, phone, date_of_birth, course, year_level, gpa, status) VALUES
('STU001', 'Aarav',  'Sharma', 'aarav.sharma@example.com',  '9876543210', '2004-03-12', 'Computer Science', 2, 3.75, 'active'),
('STU002', 'Priya',  'Nair',   'priya.nair@example.com',    '9123456780', '2003-07-25', 'Business',         3, 3.40, 'active'),
('STU003', 'Rohan',  'Patel',  'rohan.patel@example.com',   '9988776655', '2005-01-08', 'Engineering',      1, 2.90, 'inactive'),
('STU004', 'Meera',  'Iyer',   'meera.iyer@example.com',    '9001122334', '2002-11-30', 'Mathematics',      4, 3.95, 'graduated');
