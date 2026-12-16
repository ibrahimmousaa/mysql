const router = require('express').Router();
const db = require('../db');

router.post('/', async (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  if (!ProductName || Price === undefined || StockQuantity === undefined) {
    return res.status(400).json({ message: 'ProductName, Price and StockQuantity are required' });
  }
  const [result] = await db.query(
    'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
    [ProductName, Price, StockQuantity, SupplierID ?? null]
  );
  res.status(201).json({ message: 'Product created', ProductID: result.insertId });
});

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Products');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Products WHERE ProductID = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
  res.json(rows[0]);
});

router.put('/:id', async (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  const [result] = await db.query(
    `UPDATE Products
     SET ProductName = COALESCE(?, ProductName),
         Price = COALESCE(?, Price),
         StockQuantity = COALESCE(?, StockQuantity),
         SupplierID = COALESCE(?, SupplierID)
     WHERE ProductID = ?`,
    [ProductName ?? null, Price ?? null, StockQuantity ?? null, SupplierID ?? null, req.params.id]
  );
  if (result.affectedRows === 0) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product updated' });
});

router.delete('/:id', async (req, res) => {
  const [result] = await db.query('DELETE FROM Products WHERE ProductID = ?', [req.params.id]);
  if (result.affectedRows === 0) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

module.exports = router;
