import { test, expect } from '@playwright/test';
import { MySqlContainer, StartedMySqlContainer } from '@testcontainers/mysql';
import mysql, { Connection } from 'mysql2/promise';

let container: StartedMySqlContainer;
let db: Connection;

// Start a fresh MySQL and create the table
test.beforeAll(async () => {
  test.setTimeout(180_000);
  container = await new MySqlContainer('mysql:8.4').start();
  console.log('MySQL is on port', container.getPort());

  // Safe here: a throwaway database on my own machine
  db = await mysql.createConnection({
    uri: container.getConnectionUri(),
    allowPublicKeyRetrieval: true,
  });
  await db.query('CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(50))');
});

// Give every test the same starting data
test.beforeEach(async () => {
  await db.query('TRUNCATE TABLE users');
  await db.query("INSERT INTO users (name) VALUES ('Asha'), ('Ravi')");
});

// Close the connection and remove the container
test.afterAll(async () => {
  await db?.end();
  await container?.stop();
});

test('adds a user', async () => {
  await db.query("INSERT INTO users (name) VALUES ('Sanjay')");
  const [rows] = await db.query('SELECT * FROM users');
  expect(rows).toHaveLength(3);
});

test('deletes a user', async () => {
  await db.query("DELETE FROM users WHERE name = 'Ravi'");
  const [rows] = await db.query('SELECT * FROM users');
  expect(rows).toHaveLength(1);
});
