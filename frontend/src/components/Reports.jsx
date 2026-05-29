import { useEffect, useState } from 'react';
import api from '../api';

export default function Reports() {
  const [tab, setTab] = useState('daily');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [dailyData, setDailyData] = useState([]);
  const [paymentData, setPaymentData] = useState([]);

  const loadDaily = async () => {
    const { data } = await api.get(`/reports/daily-orders?date=${date}`);
    setDailyData(data);
  };

  const loadPayments = async () => {
    const { data } = await api.get('/reports/payment-status');
    setPaymentData(data);
  };

  useEffect(() => { loadDaily(); }, [date]);
  useEffect(() => { loadPayments(); }, []);

  const tabClass = (t) =>
    `px-5 py-2 rounded-t-lg font-semibold text-sm transition ${
      tab === t ? 'bg-gray-800 text-green-400 border-b-2 border-green-500' : 'bg-gray-900 text-gray-400 hover:text-gray-200'
    }`;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-green-400 mb-4">Reports</h2>
      <div className="flex gap-1 mb-0">
        <button className={tabClass('daily')} onClick={() => setTab('daily')}>Daily Order Report</button>
        <button className={tabClass('payment')} onClick={() => setTab('payment')}>Payment Status Report</button>
      </div>

      <div className="bg-gray-800 rounded-b-xl rounded-tr-xl shadow p-6 border border-gray-700">
        {tab === 'daily' && (
          <>
            <div className="flex items-center gap-3 mb-4">
              <label className="text-sm font-medium text-gray-400">Select Date:</label>
              <input type="date" className="border border-gray-600 bg-gray-700 text-white rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-500" value={date} onChange={e => setDate(e.target.value)} />
              <button onClick={loadDaily} className="bg-green-600 text-white px-4 py-1.5 rounded-lg hover:bg-green-700 text-sm transition">Refresh</button>
            </div>
            <p className="text-sm text-gray-400 mb-3">Showing orders for: <strong className="text-white">{date}</strong> — {dailyData.length} record(s)</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-900 text-green-400">
                  <tr>
                    <th className="px-4 py-3 text-left">#</th>
                    <th className="px-4 py-3 text-left">Customer</th>
                    <th className="px-4 py-3 text-left">Phone</th>
                    <th className="px-4 py-3 text-left">Product</th>
                    <th className="px-4 py-3 text-left">Qty</th>
                    <th className="px-4 py-3 text-left">Unit Price</th>
                    <th className="px-4 py-3 text-left">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyData.map((r, i) => (
                    <tr key={r.OrderID} className="border-b border-gray-700 hover:bg-gray-700 text-gray-200">
                      <td className="px-4 py-2">{i + 1}</td>
                      <td className="px-4 py-2">{r.CustomerName}</td>
                      <td className="px-4 py-2">{r.PhoneNumber}</td>
                      <td className="px-4 py-2">{r.ProductName}</td>
                      <td className="px-4 py-2">{r.OrderedQuantity}</td>
                      <td className="px-4 py-2">{Number(r.UnitPrice).toLocaleString()} RWF</td>
                      <td className="px-4 py-2 font-semibold text-green-400">{Number(r.TotalAmount).toLocaleString()} RWF</td>
                    </tr>
                  ))}
                  {!dailyData.length && <tr><td colSpan={7} className="text-center py-6 text-gray-500">No orders for this date.</td></tr>}
                </tbody>
                {dailyData.length > 0 && (
                  <tfoot className="bg-gray-900 font-bold">
                    <tr>
                      <td colSpan={6} className="px-4 py-2 text-right text-gray-300">Grand Total:</td>
                      <td className="px-4 py-2 text-green-400">
                        {dailyData.reduce((s, r) => s + Number(r.TotalAmount), 0).toLocaleString()} RWF
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </>
        )}

        {tab === 'payment' && (
          <>
            <p className="text-sm text-gray-400 mb-3">{paymentData.length} payment record(s)</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-900 text-green-400">
                  <tr>
                    <th className="px-4 py-3 text-left">#</th>
                    <th className="px-4 py-3 text-left">Customer Name</th>
                    <th className="px-4 py-3 text-left">Product Name</th>
                    <th className="px-4 py-3 text-left">Payment Amount</th>
                    <th className="px-4 py-3 text-left">Payment Date</th>
                    <th className="px-4 py-3 text-left">Method</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentData.map((r, i) => (
                    <tr key={i} className="border-b border-gray-700 hover:bg-gray-700 text-gray-200">
                      <td className="px-4 py-2">{i + 1}</td>
                      <td className="px-4 py-2">{r.CustomerName}</td>
                      <td className="px-4 py-2">{r.ProductName}</td>
                      <td className="px-4 py-2 font-semibold text-green-400">{Number(r.PaymentAmount).toLocaleString()} RWF</td>
                      <td className="px-4 py-2">{r.PaymentDate?.split('T')[0]}</td>
                      <td className="px-4 py-2">{r.PaymentMethod}</td>
                    </tr>
                  ))}
                  {!paymentData.length && <tr><td colSpan={6} className="text-center py-6 text-gray-500">No payment records found.</td></tr>}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
