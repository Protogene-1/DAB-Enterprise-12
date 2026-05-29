import { useEffect, useState } from 'react';
import api from '../api';

const empty = { CustomerID: '', ProductName: '', OrderedQuantity: '', UnitPrice: '', OrderDate: '' };

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const [o, c] = await Promise.all([api.get('/orders'), api.get('/customers')]);
    setOrders(o.data);
    setCustomers(c.data);
  };

  useEffect(() => { load(); }, []);

  const total = form.OrderedQuantity && form.UnitPrice
    ? (parseFloat(form.OrderedQuantity) * parseFloat(form.UnitPrice)).toFixed(2)
    : '0.00';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/orders/${editing}`, form);
        setMsg('Order updated successfully.');
        setEditing(null);
      } else {
        await api.post('/orders', form);
        setMsg('Order added successfully.');
      }
      setForm(empty);
      load();
    } catch { setMsg('Error saving order.'); }
  };

  const handleEdit = (o) => {
    setEditing(o.OrderID);
    setForm({
      CustomerID: o.CustomerID,
      ProductName: o.ProductName,
      OrderedQuantity: o.OrderedQuantity,
      UnitPrice: o.UnitPrice,
      OrderDate: o.OrderDate?.split('T')[0] || '',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this order?')) return;
    await api.delete(`/orders/${id}`);
    setMsg('Order deleted.');
    load();
  };

  const inputClass = "border border-gray-600 bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400";

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-4">Orders</h2>
      {msg && <p className="mb-3 text-green-400 text-sm">{msg}</p>}
      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl shadow p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-700">
        <select className={inputClass} value={form.CustomerID} onChange={e => setForm({ ...form, CustomerID: e.target.value })} required>
          <option value="">Select Customer</option>
          {customers.map(c => <option key={c.CustomerID} value={c.CustomerID}>{c.CustomerName}</option>)}
        </select>
        <input className={inputClass} placeholder="Product Name" value={form.ProductName} onChange={e => setForm({ ...form, ProductName: e.target.value })} required />
        <input type="number" min="1" className={inputClass} placeholder="Quantity" value={form.OrderedQuantity} onChange={e => setForm({ ...form, OrderedQuantity: e.target.value })} required />
        <input type="number" min="0" step="0.01" className={inputClass} placeholder="Unit Price (RWF)" value={form.UnitPrice} onChange={e => setForm({ ...form, UnitPrice: e.target.value })} required />
        <div className="border border-gray-600 rounded-lg px-3 py-2 bg-gray-900 text-gray-300">Total: <strong className="text-green-400">{total} RWF</strong></div>
        <input type="date" className={inputClass} value={form.OrderDate} onChange={e => setForm({ ...form, OrderDate: e.target.value })} required />
        <div className="md:col-span-3 flex gap-2">
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold transition">
            {editing ? 'Update' : 'Add Order'}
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
              <th className="px-4 py-3 text-left">Qty</th>
              <th className="px-4 py-3 text-left">Unit Price</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={o.OrderID} className="border-b border-gray-700 hover:bg-gray-700 text-gray-200">
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2">{o.CustomerName}</td>
                <td className="px-4 py-2">{o.ProductName}</td>
                <td className="px-4 py-2">{o.OrderedQuantity}</td>
                <td className="px-4 py-2">{Number(o.UnitPrice).toLocaleString()} RWF</td>
                <td className="px-4 py-2 text-green-400 font-semibold">{Number(o.TotalAmount).toLocaleString()} RWF</td>
                <td className="px-4 py-2">{o.OrderDate?.split('T')[0]}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button onClick={() => handleEdit(o)} className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-500 text-xs">Edit</button>
                  <button onClick={() => handleDelete(o.OrderID)} className="bg-red-700 text-white px-3 py-1 rounded hover:bg-red-600 text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {!orders.length && <tr><td colSpan={8} className="text-center py-6 text-gray-500">No orders found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
