'use client';

import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  BarChart2,
  Settings,
  Bell,
  HelpCircle,
  Package,
  TrendingUp,
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: ShoppingCart, label: 'Orders', badge: '12' },
  { icon: Package, label: 'Products' },
  { icon: Users, label: 'Customers' },
  { icon: TrendingUp, label: 'Analytics' },
  { icon: BarChart2, label: 'Reports' },
  { icon: Bell, label: 'Notifications', badge: '3' },
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' },
];

export default function Sidebar({ open }: SidebarProps) {
  return (
    <aside
      className={`${
        open ? 'w-64' : 'w-16'
      } bg-slate-900 text-white flex flex-col transition-all duration-300 ease-in-out flex-shrink-0`}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <BarChart2 size={18} className="text-white" />
          </div>
          {open && (
            <span className="font-bold text-lg tracking-tight whitespace-nowrap">
              Analytica
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-hidden">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  item.active
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon size={20} className="flex-shrink-0" />
                {open && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left whitespace-nowrap">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="bg-sky-400 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="border-t border-slate-700 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-white">JD</span>
          </div>
          {open && (
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">John Doe</p>
              <p className="text-xs text-slate-400 truncate">john@example.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
