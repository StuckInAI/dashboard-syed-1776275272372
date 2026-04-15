'use client';

import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Activity } from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  change: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

const stats: StatCard[] = [
  {
    title: 'Total Revenue',
    value: '$84,254',
    change: 12.5,
    icon: DollarSign,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    title: 'Total Orders',
    value: '3,842',
    change: 8.2,
    icon: ShoppingBag,
    color: 'text-sky-600',
    bgColor: 'bg-sky-50',
  },
  {
    title: 'Active Users',
    value: '12,634',
    change: -3.1,
    icon: Users,
    color: 'text-violet-600',
    bgColor: 'bg-violet-50',
  },
  {
    title: 'Conversion Rate',
    value: '4.63%',
    change: 1.8,
    icon: Activity,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon size={22} className={stat.color} />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4">
            {stat.change >= 0 ? (
              <TrendingUp size={14} className="text-emerald-500" />
            ) : (
              <TrendingDown size={14} className="text-red-500" />
            )}
            <span
              className={`text-sm font-medium ${
                stat.change >= 0 ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {stat.change >= 0 ? '+' : ''}{stat.change}%
            </span>
            <span className="text-sm text-slate-400">vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );
}
