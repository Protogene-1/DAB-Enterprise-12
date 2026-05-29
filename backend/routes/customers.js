import express from 'express';
import pool from '../db.js';

const router = express.Router();

const auth = (req, res, next) => {
  if (!req.session.user) return res.status(401).json({ message: 'Unauthorized' });
  next();
};

router.get('/', auth, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM customers');
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { CustomerName, PhoneNumber, Address } = req.body;
  const [result] = await pool.query(
    'INSERT INTO customers (CustomerName, PhoneNumber, Address) VALUES (?, ?, ?)',
    [CustomerName, PhoneNumber, Address]
  );
  res.json({ CustomerID: result.insertId, CustomerName, PhoneNumber, Address });
});

router.put('/:id', auth, async (req, res) => {
  const { CustomerName, PhoneNumber, Address } = req.body;
  await pool.query(
    'UPDATE customers SET CustomerName=?, PhoneNumber=?, Address=? WHERE CustomerID=?',
    [CustomerName, PhoneNumber, Address, req.params.id]
  );
  res.json({ message: 'Updated' });
});

router.delete('/:id', auth, async (req, res) => {
  await pool.query('DELETE FROM customers WHERE CustomerID=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

export default router;
