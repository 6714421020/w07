CREATE DATABASE IF NOT EXISTS w07_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE w07_db;

CREATE TABLE IF NOT EXISTS topopening (
  id INT AUTO_INCREMENT PRIMARY KEY,
  release_date DATE NOT NULL,
  opening DECIMAL(15, 2) NOT NULL
);

-- ข้อมูลตัวอย่างสำหรับทดสอบกราฟ (สามารถลบและแทนที่ด้วยข้อมูลจริงได้)
INSERT INTO topopening (release_date, opening) VALUES
('2020-01-10', 120000.00),
('2020-05-22', 180000.00),
('2021-02-12', 150000.00),
('2021-08-19', 210000.00),
('2022-03-04', 175000.00),
('2022-11-25', 260000.00),
('2023-04-14', 230000.00),
('2023-09-08', 310000.00),
('2024-02-16', 280000.00),
('2024-07-12', 360000.00);
