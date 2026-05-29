import { useEffect, useState } from 'react';
import api from '../api';

const empty = { CustomerName: '', PhoneNumber: '', Address: '' };

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const { data } = await api.get('/customers');
    setCustomers(data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/customers/${editing}`, form);
        setMsg('Customer updated successfully.');
        setEditing(null);
      } else {
        await api.post('/customers', form);
        setMsg('Customer added successfully.');
      }
      setForm(empty);
      load();
    } catch { setMsg('Error saving customer.'); }
  };

  const handleEdit = (c) => {
    setEditing(c.CustomerID);
    setForm({ CustomerName: c.CustomerName, PhoneNumber: c.PhoneNumber, Address: c.Address });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this customer?')) return;
    await api.delete(`/customers/${id}`);
    setMsg('Customer deleted.');
    load();
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-4">Customers</h2>
      {msg && <p className="mb-3 text-green-400 text-sm">{msg}</p>}
      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl shadow p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-700">
        <input className="border border-gray-600 bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400" placeholder="Customer Name" value={form.CustomerName} onChange={e => setForm({ ...form, CustomerName: e.target.value })} required />
        <input className="border border-gray-600 bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400" placeholder="Phone Number" value={form.PhoneNumber} onChange={e => setForm({ ...form, PhoneNumber: e.target.value })} required />
        <input className="border border-gray-600 bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400" placeholder="Address" value={form.Address} onChange={e => setForm({ ...form, Address: e.target.value })} required />
        <div className="md:col-span-3 flex gap-2">
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold transition">
            {editing ? 'Update' : 'Add Customer'}
          </button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }} className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition">Cancel</button>}
        </div>
      </form>

      <div className="bg-gray-800 rounded-xl shadow overflow-x-auto border border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-900 text-green-400">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Phone</th>
              <th className="px-4 py-3 text-left">Address</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={c.CustomerID} className="border-b border-gray-700 hover:bg-gray-700 text-gray-200">
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2">{c.CustomerName}</td>
                <td className="px-4 py-2">{c.PhoneNumber}</td>
                <td className="px-4 py-2">{c.Address}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button onClick={() => handleEdit(c)} className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-500 text-xs">Edit</button>
                  <button onClick={() => handleDelete(c.CustomerID)} className="bg-red-700 text-white px-3 py-1 rounded hover:bg-red-600 text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {!customers.length && <tr><td colSpan={5} className="text-center py-6 text-gray-500">No customers found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
