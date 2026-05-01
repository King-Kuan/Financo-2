import * as React from "react";
import { StatsGrid } from "./components/StatsGrid";
import { RecentTransactions } from "./components/RecentTransactions";
import { StockAlerts } from "./components/StockAlerts";
import { RevenueChart } from "@/features/analytics/components/RevenueChart";
import { Button } from "@/components/ui/button";
import { Plus, FileText, Package, Wallet } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "@/contexts/AuthContext";

export default function Dashboard() {
  const { business, user } = useAuth();
  
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">Financial Overview</h1>
          <p className="text-slate-500 mt-2 font-medium">Monitoring {business?.name || 'your business'} operations in real-time.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button className="bg-ledger-900 hover:bg-ledger-800 text-white rounded-xl gap-2 h-11 px-6 font-bold shadow-lg shadow-ledger-900/20 active:scale-95 transition-all">
            <Plus className="w-4 h-4" /> New Sale
          </Button>
          <Button variant="outline" className="rounded-xl border-slate-200 border-2 gap-2 h-11 px-6 font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all">
            <FileText className="w-4 h-4" /> New Invoice
          </Button>
          <Button variant="outline" className="rounded-xl border-slate-200 border-2 gap-2 h-11 px-6 font-bold text-slate-600 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200 transition-all">
            <Package className="w-4 h-4" /> Add Stock
          </Button>
        </div>
      </div>

      <StatsGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <RevenueChart />
          <RecentTransactions />
        </div>
        <div className="space-y-8">
          <StockAlerts />
          <div className="p-6 rounded-2xl bg-ledger-900 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Wallet className="w-24 h-24" />
            </div>
            <p className="text-[10px] font-mono tracking-widest uppercase text-slate-400 mb-2">MoMo Bridge</p>
            <h3 className="text-xl font-serif font-bold mb-4">Subscription due soon</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">Your Growth plan renews in 7 days. Ensure your MoMo wallet is funded.</p>
            <Button className="w-full bg-financo-green hover:bg-emerald-600 text-white rounded-xl font-bold h-11 shadow-lg shadow-financo-green/20">
              Renew Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
