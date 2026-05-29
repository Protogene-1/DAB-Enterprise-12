import { useEffect, useState } from 'react';
import api from '../api';

const empty = { OrderID: '', PaymentAmount: '', PaymentMethod: '', PaymentDate: '' };
const methods = ['Cash', 'Mobile Money', 'Bank Transfer', 'Cheque'];

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [p, o] = await Promise.all([api.get('/payments'), api.get('/orders')]);
    setPayments(p.data);
    setOrders(o.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/payments/${editing}`, form);
        setMsg('Payment updated successfully.');
        setEditing(null);
      } else {
        await api.post('/payments', form);
        setMsg('Payment recorded successfully.');
      }
      setForm(empty);
      load();
    } catch { setMsg('Error saving payment.'); }
  };

  const handleEdit = (p) => {
    setEditing(p.PaymentID);
    setForm({
      OrderID: p.OrderID,
      PaymentAmount: p.PaymentAmount,
      PaymentMethod: p.PaymentMethod,
      PaymentDate: p.PaymentDate?.split('T')[0] || '',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this payment?')) return;
    await api.delete(`/payments/${id}`);
    setMsg('Payment deleted.');
    load();
  };

  const inputClass = "border border-gray-600 bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400";

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-4">Payments</h2>
      {msg && <p className="mb-3 text-green-400 text-sm">{msg}</p>}
      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl shadow p-6 mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 border border-gray-700">
        <select className={inputClass} value={form.OrderID} onChange={e => setForm({ ...form, OrderID: e.target.value })} required>
          <option value="">Select Order</option>
          {orders.map(o => <option key={o.OrderID} value={o.OrderID}>#{o.OrderID} - {o.CustomerName} ({o.ProductName})</option>)}
        </select>
        <input type="number" min="0" step="0.01" className={inputClass} placeholder="Payment Amount (RWF)" value={form.PaymentAmount} onChange={e => setForm({ ...form, PaymentAmount: e.target.value })} required />
        <select className={inputClass} value={form.PaymentMethod} onChange={e => setForm({ ...form, PaymentMethod: e.target.value })} required>
          <option value="">Select Payment Method</option>
          {methods.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <input type="date" className={inputClass} value={form.PaymentDate} onChange={e => setForm({ ...form, PaymentDate: e.target.value })} required />
        <div className="md:col-span-2 flex gap-2">
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold transition">
            {editing ? 'Update' : 'Record Payment'}
          </button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition">Cancel</button>}
        </div>
      </form>

      <div className="bg-gray-800 rounded-xl shadow overflow-x-auto border border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-900 text-green-400">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Amount</th>
              <th className="px-4 py-3 text-left">Method</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr key={p.PaymentID} className="border-b border-gray-700 hover:bg-gray-700 text-gray-200">
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2">{p.CustomerName}</td>
                <td className="px-4 py-2">{p.ProductName}</td>
                <td className="px-4 py-2 text-green-400 font-semibold">{Number(p.PaymentAmount).toLocaleString()} RWF</td>
                <td className="px-4 py-2">{p.PaymentMethod}</td>
                <td className="px-4 py-2">{p.PaymentDate?.split('T')[0]}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button onClick={() => handleEdit(p)} className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-500 text-xs">Edit</button>
                  <button onClick={() => handleDelete(p.PaymentID)} className="bg-red-700 text-white px-3 py-1 rounded hover:bg-red-600 text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {!payments.length && <tr><td colSpan={7} className="text-center py-6 text-gray-500">No payments found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
