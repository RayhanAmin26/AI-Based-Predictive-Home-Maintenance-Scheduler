CREATE DATABASE home_maintenance;
USE home_maintenance;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100),
  password VARCHAR(100),
  role VARCHAR(20)
);

CREATE TABLE appliances (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  name VARCHAR(100),
  purchase_date DATE
);

CREATE TABLE schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  appliance_id INT,
  schedule_date DATE,
  status VARCHAR(50)
);
