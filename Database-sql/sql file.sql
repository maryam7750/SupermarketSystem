CREATE DATABASE SupermarketDB;
GO

USE SupermarketDB;
GO



-- Products Table
CREATE TABLE Products
(
    ProductId INT IDENTITY(1,1) PRIMARY KEY,
    ProductName VARCHAR(100) NOT NULL,
    Category VARCHAR(100),
    Price DECIMAL(10,2) NOT NULL,
    Quantity INT NOT NULL
);



-- Customers Table
CREATE TABLE Customers
(
    CustomerId INT IDENTITY(1,1) PRIMARY KEY,
    FullName VARCHAR(100) NOT NULL,
    Phone VARCHAR(20),
    Address VARCHAR(200)
);



-- Sales Table
CREATE TABLE Sales
(
    SaleId INT IDENTITY(1,1) PRIMARY KEY,

    CustomerId INT NOT NULL,

    SaleDate DATETIME DEFAULT GETDATE(),

    TotalAmount DECIMAL(10,2) NOT NULL,


    FOREIGN KEY (CustomerId)
    REFERENCES Customers(CustomerId)
);



-- SaleDetails Table
CREATE TABLE SaleDetails
(
    SaleDetailId INT IDENTITY(1,1) PRIMARY KEY,

    SaleId INT NOT NULL,

    ProductId INT NOT NULL,

    Quantity INT NOT NULL,

    Price DECIMAL(10,2) NOT NULL,


    FOREIGN KEY (SaleId)
    REFERENCES Sales(SaleId),


    FOREIGN KEY (ProductId)
    REFERENCES Products(ProductId)
);




-- Insert Products

INSERT INTO Products
(ProductName, Category, Price, Quantity)
VALUES

('Laptop','Electronics',800,10),

('Phone','Electronics',500,20),

('Milk','Food',2,50),

('Keyboard','Accessories',30,15);





-- Insert Customers

INSERT INTO Customers
(FullName, Phone, Address)
VALUES

('Ahmed Ali','0610000000','Mogadishu'),

('Hodan Mohamed','0620000000','Somalia');






-- Insert Sales

INSERT INTO Sales
(CustomerId, TotalAmount)
VALUES

(1,1300);







-- Insert Sale Details

INSERT INTO SaleDetails
(SaleId, ProductId, Quantity, Price)
VALUES

(1,1,1,800),

(1,2,1,500);







-- Check Data

SELECT * FROM Products;

SELECT * FROM Customers;

SELECT * FROM Sales;

SELECT * FROM SaleDetails;