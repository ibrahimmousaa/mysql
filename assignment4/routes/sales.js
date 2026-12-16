const router = require('express').Router();
const db = require('../db');

router.post('/', async (req, res) => {
  const { ProductID, QuantitySold, SaleDate } = req.body;
  if (!ProductID || !QuantitySold) {
    return res.status(400).json({ message: 'ProductID and QuantitySold are required' });
  }
  const [result] = await db.query(
    'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, COALESCE(?, CURDATE()))',
    [ProductID, QuantitySold, SaleDate ?? null]
  );
  res.status(201).json({ message: 'Sale recorded', SaleID: result.insertId });
});

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Sales');
  res.json(rows);
});

router.get('/product/:productId', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Sales WHERE ProductID = ?', [req.params.productId]);
  res.json(rows);
});

module.exports = router;
