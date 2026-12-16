const router = require('express').Router();
const db = require('../db');

router.post('/', async (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  if (!SupplierName) {
    return res.status(400).json({ message: 'SupplierName is required' });
  }
  const [result] = await db.query(
    'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
    [SupplierName, ContactNumber ?? null]
  );
  res.status(201).json({ message: 'Supplier created', SupplierID: result.insertId });
});

router.get('/', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM Suppliers');
  res.json(rows);
});

router.put('/:id', async (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  const [result] = await db.query(
    `UPDATE Suppliers
     SET SupplierName = COALESCE(?, SupplierName),
         ContactNumber = COALESCE(?, ContactNumber)
     WHERE SupplierID = ?`,
    [SupplierName ?? null, ContactNumber ?? null, req.params.id]
  );
  if (result.affectedRows === 0) return res.status(404).json({ message: 'Supplier not found' });
  res.json({ message: 'Supplier updated' });
});

router.delete('/:id', async (req, res) => {
  const [result] = await db.query('DELETE FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
  if (result.affectedRows === 0) return res.status(404).json({ message: 'Supplier not found' });
  res.json({ message: 'Supplier deleted' });
});

module.exports = router;
