import * as React from "react";
import { StatsGrid } from "@/features/dashboard/components/StatsGrid";
import { NexusCard } from "@/components/nexus/NexusCard";
import { formatCurrency } from "@/utils/formatCurrency";
import { Wallet, Landmark, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ACCOUNTS = [
  { name: 'Cash Drawer', type: 'Cash', balance: 234500, icon: Wallet, color: 'bg-financo-green' },
  { name: 'MTN MoMo Wallet', type: 'MoMo', balance: 198300, icon: Smartphone, color: 'bg-financo-amber' },
  { name: 'Bank of Kigali', type: 'Bank', balance: 1240000, icon: Landmark, color: 'bg-ledger-900' },
];

export default function CashBank() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Cash & Bank</h1>
        <p className="text-slate-500 mt-2">Manage your liquidity across all accounts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACCOUNTS.map(acc => (
          <NexusCard key={acc.name} className="p-6 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-8 opacity-5 ${acc.color} rounded-full -mr-8 -mt-8 group-hover:scale-110 transition-transform`} />
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-10 h-10 rounded-xl ${acc.color} text-white flex items-center justify-center shadow-lg shadow-slate-200`}>
                <acc.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-slate-900">{acc.name}</h3>
                <p className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">{acc.type}</p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Available balance</p>
                <div className="text-2xl font-mono font-bold text-slate-900">{formatCurrency(acc.balance, 'RWF')}</div>
              </div>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-ledger-900">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </NexusCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NexusCard className="p-8">
          <h3 className="text-lg font-serif font-bold text-slate-900 mb-4">Reconciliation Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">Cash on hand (logged)</span>
              <span className="font-mono text-sm font-bold text-slate-900">234,500 RWF</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">MoMo wallet balance</span>
              <span className="font-mono text-sm font-bold text-slate-900">198,300 RWF</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm font-bold text-financo-red">Variance Detected</span>
              <span className="font-mono text-sm font-bold text-financo-red">−36,200 RWF</span>
            </div>
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 mt-4">
              <p className="text-xs text-red-600 leading-relaxed font-medium">
                The midnight Reconciliation Engine detected a variance. 
                Unlogged cash transactions may be affecting the balance. Review suggested.
              </p>
            </div>
            <Button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl mt-4">
              Review Transactions
            </Button>
          </div>
        </NexusCard>
      </div>
    </div>
  );
}
