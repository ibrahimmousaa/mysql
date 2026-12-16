const router = require('express').Router();
const db = require('../db');

router.get('/total-sold', async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalSold
     FROM Products p
     LEFT JOIN Sales s ON s.ProductID = p.ProductID
     GROUP BY p.ProductID, p.ProductName`
  );
  res.json(rows);
});

router.get('/highest-stock', async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM Products WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products)'
  );
  res.json(rows);
});

router.get('/suppliers-f', async (req, res) => {
  const [rows] = await db.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'");
  res.json(rows);
});

router.get('/never-sold', async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.*
     FROM Products p
     LEFT JOIN Sales s ON s.ProductID = p.ProductID
     WHERE s.SaleID IS NULL`
  );
  res.json(rows);
});

router.get('/sales-details', async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.ProductName, s.QuantitySold, s.SaleDate
     FROM Sales s
     JOIN Products p ON p.ProductID = s.ProductID`
  );
  res.json(rows);
});

module.exports = router;
