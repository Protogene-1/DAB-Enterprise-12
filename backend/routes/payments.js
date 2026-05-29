import express from 'express';
import pool from '../db.js';

const router = express.Router();

const auth = (req, res, next) => {
  if (!req.session.user) return res.status(401).json({ message: 'Unauthorized' });
  next();
};

router.get('/', auth, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT p.*, o.ProductName, o.TotalAmount, c.CustomerName
     FROM payments p
     JOIN orders o ON p.OrderID = o.OrderID
     JOIN customers c ON o.CustomerID = c.CustomerID
     ORDER BY p.PaymentDate DESC`
  );
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { OrderID, PaymentAmount, PaymentMethod, PaymentDate } = req.body;
  const [result] = await pool.query(
    'INSERT INTO payments (OrderID, PaymentAmount, PaymentMethod, PaymentDate) VALUES (?, ?, ?, ?)',
    [OrderID, PaymentAmount, PaymentMethod, PaymentDate]
  );
  res.json({ PaymentID: result.insertId });
});

router.put('/:id', auth, async (req, res) => {
  const { OrderID, PaymentAmount, PaymentMethod, PaymentDate } = req.body;
  await pool.query(
    'UPDATE payments SET OrderID=?, PaymentAmount=?, PaymentMethod=?, PaymentDate=? WHERE PaymentID=?',
    [OrderID, PaymentAmount, PaymentMethod, PaymentDate, req.params.id]
  );
  res.json({ message: 'Updated' });
});

router.delete('/:id', auth, async (req, res) => {
  await pool.query('DELETE FROM payments WHERE PaymentID=?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

export default router;
