CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  role VARCHAR(20)
);
INSERT INTO users (name, role) VALUES
  ('Asha', 'admin'),
  ('Ravi', 'customer'),
  ('Meena', 'customer');
