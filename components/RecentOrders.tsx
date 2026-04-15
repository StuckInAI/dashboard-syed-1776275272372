'use client';

type OrderStatus = 'Completed' | 'Pending' | 'Processing' | 'Cancelled';

interface Order {
  id: string;
  customer: string;
  product: string;
  date: string;
  amount: string;
  status: OrderStatus;
  avatar: string;
}

const orders: Order[] = [
  {
    id: '#ORD-7291',
    customer: 'Alice Johnson',
    product: 'Premium Plan',
    date: 'Jul 28, 2024',
    amount: '$299.00',
    status: 'Completed',
    avatar: 'AJ',
  },
  {
    id: '#ORD-7290',
    customer: 'Bob Martinez',
    product: 'Starter Pack',
    date: 'Jul 27, 2024',
    amount: '$49.00',
    status: 'Pending',
    avatar: 'BM',
  },
  {
    id: '#ORD-7289',
    customer: 'Carol White',
    product: 'Enterprise Suite',
    date: 'Jul 27, 2024',
    amount: '$999.00',
    status: 'Processing',
    avatar: 'CW',
  },
  {
    id: '#ORD-7288',
    customer: 'David Lee',
    product: 'Pro Bundle',
    date: 'Jul 26, 2024',
    amount: '$149.00',
    status: 'Completed',
    avatar: 'DL',
  },
  {
    id: '#ORD-7287',
    customer: 'Emma Davis',
    product: 'Starter Pack',
    date: 'Jul 26, 2024',
    amount: '$49.00',
    status: 'Cancelled',
    avatar: 'ED',
  },
  {
    id: '#ORD-7286',
    customer: 'Frank Wilson',
    product: 'Premium Plan',
    date: 'Jul 25, 2024',
    amount: '$299.00',
    status: 'Completed',
    avatar: 'FW',
  },
];

const statusConfig: Record<OrderStatus, { bg: string; text: string }> = {
  Completed: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  Pending: { bg: 'bg-amber-50', text: 'text-amber-700' },
  Processing: { bg: 'bg-sky-50', text: 'text-sky-700' },
  Cancelled: { bg: 'bg-red-50', text: 'text-red-700' },
};

const avatarColors = [
  'from-sky-400 to-blue-500',
  'from-violet-400 to-purple-500',
  'from-emerald-400 to-teal-500',
  'from-amber-400 to-orange-500',
  'from-rose-400 to-pink-500',
  'from-indigo-400 to-blue-500',
];

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Recent Orders</h2>
          <p className="text-sm text-slate-500 mt-0.5">Latest customer orders</p>
        </div>
        <button className="text-sm text-sky-600 font-medium hover:text-sky-700 transition-colors">
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Order</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Customer</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Product</th>
              <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Date</th>
              <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Amount</th>
              <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order, idx) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-700">{order.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center flex-shrink-0`}
                    >
                      <span className="text-xs font-bold text-white">{order.avatar}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-700 whitespace-nowrap">{order.customer}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600 whitespace-nowrap">{order.product}</td>
                <td className="px-4 py-4 text-sm text-slate-500 whitespace-nowrap">{order.date}</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-700 text-right">{order.amount}</td>
                <td className="px-4 py-4 text-center">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      statusConfig[order.status].bg
                    } ${statusConfig[order.status].text}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
