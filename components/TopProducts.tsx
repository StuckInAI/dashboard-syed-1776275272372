'use client';

interface Product {
  name: string;
  sales: number;
  revenue: string;
  growth: number;
  color: string;
}

const products: Product[] = [
  { name: 'Enterprise Suite', sales: 842, revenue: '$84,158', growth: 18.2, color: 'bg-sky-500' },
  { name: 'Premium Plan', sales: 631, revenue: '$46,169', growth: 12.5, color: 'bg-violet-500' },
  { name: 'Pro Bundle', sales: 524, revenue: '$29,100', growth: 8.4, color: 'bg-emerald-500' },
  { name: 'Starter Pack', sales: 398, revenue: '$7,602', growth: -2.1, color: 'bg-amber-500' },
  { name: 'Add-on Pack', sales: 215, revenue: '$4,515', growth: 5.7, color: 'bg-rose-500' },
];

const maxSales = Math.max(...products.map((p) => p.sales));

export default function TopProducts() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Top Products</h2>
          <p className="text-sm text-slate-500 mt-0.5">By sales volume</p>
        </div>
        <button className="text-sm text-sky-600 font-medium hover:text-sky-700 transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-5">
        {products.map((product) => (
          <div key={product.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-slate-700 truncate mr-2">{product.name}</span>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-sm font-semibold text-slate-700">{product.sales}</span>
                <span
                  className={`text-xs font-medium ${
                    product.growth >= 0 ? 'text-emerald-600' : 'text-red-500'
                  }`}
                >
                  {product.growth >= 0 ? '+' : ''}{product.growth}%
                </span>
              </div>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div
                className={`${product.color} h-1.5 rounded-full transition-all duration-500`}
                style={{ width: `${(product.sales / maxSales) * 100}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-1">{product.revenue} revenue</p>
          </div>
        ))}
      </div>
    </div>
  );
}
