const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

app.use('/products', require('./routes/products'));
app.use('/suppliers', require('./routes/suppliers'));
app.use('/sales', require('./routes/sales'));
app.use('/admin', require('./routes/admin'));
app.use('/reports', require('./routes/reports'));

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  const badRequest = ['ER_NO_REFERENCED_ROW_2', 'ER_DUP_FIELDNAME', 'ER_CANT_DROP_FIELD_OR_KEY'];
  if (badRequest.includes(err.code)) {
    return res.status(400).json({ message: err.sqlMessage });
  }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({ message: 'Row is referenced by other records' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
});

const PORT = process.env.PORT || 3000;

db.initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Could not connect to the database:', err.message);
    process.exit(1);
  });
