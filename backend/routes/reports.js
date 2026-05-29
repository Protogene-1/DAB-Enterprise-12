import express from 'express';
import pool from '../db.js';

const router = express.Router();

const auth = (req, res, next) => {
  if (!req.session.user) return res.status(401).json({ message: 'Unauthorized' });
  next();
};

// Daily customer order report
router.get('/daily-orders', auth, async (req, res) => {
  const { date } = req.query;
  const target = date || new Date().toISOString().split('T')[0];
  const [rows] = await pool.query(
    `SELECT o.OrderID, c.CustomerName, c.PhoneNumber, o.ProductName,
            o.OrderedQuantity, o.UnitPrice, o.TotalAmount, o.OrderDate
     FROM orders o
     JOIN customers c ON o.CustomerID = c.CustomerID
     WHERE o.OrderDate = ?
     ORDER BY o.OrderID`,
    [target]
  );
  res.json(rows);
});

// Payment status report
router.get('/payment-status', auth, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT c.CustomerName, o.ProductName, p.PaymentAmount, p.PaymentDate, p.PaymentMethod
     FROM payments p
     JOIN orders o ON p.OrderID = o.OrderID
     JOIN customers c ON o.CustomerID = c.CustomerID
     ORDER BY p.PaymentDate DESC`
  );
  res.json(rows);
});

export default router;
