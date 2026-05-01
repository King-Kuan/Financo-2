import * as React from "react";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  DollarSign, 
  BarChart3, 
  FileText,
  Activity
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const STATS = [
  {
    label: 'Revenue (Month)',
    value: '847,500',
    sub: 'RWF · April 2025',
    trend: '▲ 12.4% vs March',
    trendUp: true,
    icon: DollarSign,
    color: 'bg-emerald-500/10 text-emerald-600',
    accent: 'emerald',
  },
  {
    label: 'Net Profit',
    value: '312,200',
    sub: 'RWF · After COGS',
    trend: '▲ 8.1% margin',
    trendUp: true,
    icon: BarChart3,
    color: 'bg-slate-900/10 text-slate-900',
    accent: 'ledger',
  },
  {
    label: 'Outstanding Invoices',
    value: '124,000',
    sub: 'RWF · 4 unpaid',
    trend: '▼ 2 overdue',
    trendUp: false,
    icon: FileText,
    color: 'bg-amber-500/10 text-amber-600',
    accent: 'amber',
  },
  {
    label: 'Health Score',
    value: '78/100',
    sub: 'High Operational Efficiency',
    trend: '▲ +4 from March',
    trendUp: true,
    icon: Activity,
    color: 'bg-financo-green/10 text-financo-green',
    accent: 'green',
  },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {STATS.map((stat) => (
        <Card key={stat.label} className="border-slate-200 overflow-hidden group hover:border-slate-300 transition-all financo-shadow">
          <CardContent className="p-6 relative">
            <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-[0.03] ${stat.color} group-hover:scale-110 transition-transform`} />
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                stat.trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              }`}>
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">{stat.value}</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-1">{stat.sub}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
