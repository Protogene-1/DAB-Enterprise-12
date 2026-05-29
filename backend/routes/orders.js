import express from 'express';
import pool from '../db.js';

const router = express.Router();

const auth = (req, res, next) => {
  if (!req.session.user) return res.status(401).json({ message: 'Unauthorized' });
  next();
};

router.get('/', auth, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT o.*, c.CustomerName FROM orders o
     JOIN customers c ON o.CustomerID = c.CustomerID
     ORDER BY o.OrderDate DESC`
  );
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { CustomerID, ProductName, OrderedQuantity, UnitPrice, OrderDate } = req.body;
  const TotalAmount = OrderedQuantity * UnitPrice;
  const [result] = await pool.query(
    'INSERT INTO orders (CustomerID, ProductName, OrderedQuantity, UnitPrice, TotalAmount, OrderDate) VALUES (?, ?, ?, ?, ?, ?)',
    [CustomerID, ProductName, OrderedQuantity, UnitPrice, TotalAmount, OrderDate || new Date().toISOString().split('T')[0]]
  );
  res.json({ OrderID: result.insertId, TotalAmount });
});

router.put('/:id', auth, async (req, res) => {
  const { CustomerID, ProductName, OrderedQuantity, UnitPrice, OrderDate } = req.body;
  const TotalAmount = OrderedQuantity * UnitPrice;
  await pool.query(
    'UPDATE orders SET CustomerID=?, ProductName=?, OrderedQuantity=?, UnitPrice=?, TotalAmount=?, OrderDate=? WHERE OrderID=?',
    [CustomerID, ProductName, OrderedQuantity, UnitPrice, TotalAmount, OrderDate, req.params.id]
  );
  res.json({ message: 'Updated' });
});

router.delete('/:id', auth, async (req, res) => {
  await pool.query('DELETE FROM orders WHERE OrderID=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

export default router;
