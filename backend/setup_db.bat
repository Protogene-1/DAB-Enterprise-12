@echo off
C:\xampp2\mysql\bin\mysql.exe -u root coms_db -e "CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(50) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL);"
C:\xampp2\mysql\bin\mysql.exe -u root coms_db -e "CREATE TABLE IF NOT EXISTS customers (CustomerID INT AUTO_INCREMENT PRIMARY KEY, CustomerName VARCHAR(100) NOT NULL, PhoneNumber VARCHAR(20) NOT NULL, Address VARCHAR(255) NOT NULL);"
C:\xampp2\mysql\bin\mysql.exe -u root coms_db -e "CREATE TABLE IF NOT EXISTS orders (OrderID INT AUTO_INCREMENT PRIMARY KEY, CustomerID INT NOT NULL, ProductName VARCHAR(100) NOT NULL, OrderedQuantity INT NOT NULL, UnitPrice DECIMAL(10,2) NOT NULL, TotalAmount DECIMAL(10,2) NOT NULL, OrderDate DATE NOT NULL, FOREIGN KEY (CustomerID) REFERENCES customers(CustomerID) ON DELETE CASCADE);"
C:\xampp2\mysql\bin\mysql.exe -u root coms_db -e "CREATE TABLE IF NOT EXISTS payments (PaymentID INT AUTO_INCREMENT PRIMARY KEY, OrderID INT NOT NULL, PaymentAmount DECIMAL(10,2) NOT NULL, PaymentMethod VARCHAR(50) NOT NULL, PaymentDate DATE NOT NULL, FOREIGN KEY (OrderID) REFERENCES orders(OrderID) ON DELETE CASCADE);"
C:\xampp2\mysql\bin\mysql.exe -u root coms_db -e "SHOW TABLES;"
echo Done!
pause
