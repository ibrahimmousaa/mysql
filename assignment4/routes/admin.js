const router = require('express').Router();
const db = require('../db');

// table modifications
router.post('/add-category', async (req, res) => {
  await db.query('ALTER TABLE Products ADD COLUMN Category VARCHAR(50)');
  res.json({ message: 'Category column added' });
});

router.post('/remove-category', async (req, res) => {
  await db.query('ALTER TABLE Products DROP COLUMN Category');
  res.json({ message: 'Category column removed' });
});

router.post('/contact-number-varchar', async (req, res) => {
  await db.query('ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)');
  res.json({ message: 'ContactNumber is now VARCHAR(15)' });
});

router.post('/product-name-not-null', async (req, res) => {
  await db.query('ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL');
  res.json({ message: 'ProductName is now NOT NULL' });
});

// initial data
router.post('/seed', async (req, res) => {
  const [existing] = await db.query('SELECT SupplierID FROM Suppliers WHERE SupplierName = ?', ['FreshFoods']);
  if (existing.length > 0) {
    return res.status(409).json({ message: 'Seed data was already inserted' });
  }

  const conn = await db.getPool().getConnection();
  try {
    await conn.beginTransaction();

    const [supplier] = await conn.query(
      'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      ['FreshFoods', '01001234567']
    );
    const supplierId = supplier.insertId;

    const [products] = await conn.query(
      'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES ?',
      [[
        ['Milk', 15.0, 50, supplierId],
        ['Bread', 10.0, 30, supplierId],
        ['Eggs', 20.0, 40, supplierId],
      ]]
    );
    const milkId = products.insertId;

    await conn.query(
      'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
      [milkId, 2, '2025-05-20']
    );

    await conn.commit();
    res.status(201).json({ message: 'Seed data inserted' });
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
});

router.put('/bread-price', async (req, res) => {
  const [result] = await db.query('UPDATE Products SET Price = 25.00 WHERE ProductName = ?', ['Bread']);
  if (result.affectedRows === 0) return res.status(404).json({ message: 'Bread not found' });
  res.json({ message: 'Bread price updated to 25.00' });
});

router.delete('/eggs', async (req, res) => {
  const [result] = await db.query('DELETE FROM Products WHERE ProductName = ?', ['Eggs']);
  if (result.affectedRows === 0) return res.status(404).json({ message: 'Eggs not found' });
  res.json({ message: 'Eggs deleted' });
});

module.exports = router;
