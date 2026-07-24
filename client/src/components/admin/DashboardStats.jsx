import React from 'react';
import { Users, Sparkles, PhoneCall, CheckCircle2 } from 'lucide-react';

const DashboardStats = ({ stats, activeFilter, onFilterChange }) => {
  const cards = [
    {
      key: 'All',
      label: 'Total Leads',
      count: stats?.totalLeads ?? 0,
      icon: Users,
      badgeColor: 'text-indigo-700 bg-indigo-50 border-indigo-100',
      iconColor: 'text-indigo-600',
    },
    {
      key: 'New',
      label: 'New Leads',
      count: stats?.newLeads ?? 0,
      icon: Sparkles,
      badgeColor: 'text-blue-700 bg-blue-50 border-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      key: 'Contacted',
      label: 'Contacted Leads',
      count: stats?.contactedLeads ?? 0,
      icon: PhoneCall,
      badgeColor: 'text-amber-700 bg-amber-50 border-amber-100',
      iconColor: 'text-amber-600',
    },
    {
      key: 'Closed',
      label: 'Closed Leads',
      count: stats?.closedLeads ?? 0,
      icon: CheckCircle2,
      badgeColor: 'text-emerald-700 bg-emerald-50 border-emerald-100',
      iconColor: 'text-emerald-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        const isSelected = activeFilter === card.key;
        return (
          <button
            key={card.key}
            onClick={() => onFilterChange(card.key)}
            className={`text-left p-5 rounded-2xl bg-white border ${
              isSelected ? 'border-indigo-600 ring-2 ring-indigo-600/20 shadow-md' : 'border-slate-200 hover:border-slate-300'
            } transition-all cursor-pointer group shadow-sm`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
                {card.label}
              </span>
              <div className={`w-9 h-9 rounded-xl ${card.badgeColor} border flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {card.count}
              </div>
              {isSelected && (
                <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-600">
                  Filtered
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default DashboardStats;
