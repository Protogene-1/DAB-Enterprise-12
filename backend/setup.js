import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const conn = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

await conn.execute(`CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
)`);

await conn.execute(`CREATE TABLE IF NOT EXISTS customers (
  CustomerID INT AUTO_INCREMENT PRIMARY KEY,
  CustomerName VARCHAR(100) NOT NULL,
  PhoneNumber VARCHAR(20) NOT NULL,
  Address VARCHAR(255) NOT NULL
)`);

await conn.execute(`CREATE TABLE IF NOT EXISTS orders (
  OrderID INT AUTO_INCREMENT PRIMARY KEY,
  CustomerID INT NOT NULL,
  ProductName VARCHAR(100) NOT NULL,
  OrderedQuantity INT NOT NULL,
  UnitPrice DECIMAL(10,2) NOT NULL,
  TotalAmount DECIMAL(10,2) NOT NULL,
  OrderDate DATE NOT NULL,
  FOREIGN KEY (CustomerID) REFERENCES customers(CustomerID) ON DELETE CASCADE
)`);

await conn.execute(`CREATE TABLE IF NOT EXISTS payments (
  PaymentID INT AUTO_INCREMENT PRIMARY KEY,
  OrderID INT NOT NULL,
  PaymentAmount DECIMAL(10,2) NOT NULL,
  PaymentMethod VARCHAR(50) NOT NULL,
  PaymentDate DATE NOT NULL,
  FOREIGN KEY (OrderID) REFERENCES orders(OrderID) ON DELETE CASCADE
)`);

const [tables] = await conn.execute('SHOW TABLES');
console.log('Tables created:', tables.map(t => Object.values(t)[0]));
await conn.end();
