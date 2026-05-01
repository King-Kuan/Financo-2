import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, FileText, Receipt, Package } from "lucide-react";

const TRANSACTIONS = [
  { id: 1, type: 'sale', name: 'Sale #1042 — 6 items', meta: 'MOMO · Today 14:22 · Cashier: Diane', amount: '+47,500 RWF', status: 'Paid', icon: ShoppingCart, color: 'bg-emerald-50 text-emerald-600' },
  { id: 2, type: 'invoice', name: 'Invoice #INV-089 — Rubavu Traders', meta: 'Net 30 · Due Apr 28 · 60-day bucket', amount: '−82,000 RWF', status: 'Overdue', icon: FileText, color: 'bg-red-50 text-red-600' },
  { id: 3, type: 'sale', name: 'Sale #1041 — 2 items', meta: 'Cash · Today 11:05 · Cashier: Eric', amount: '+12,000 RWF', status: 'Paid', icon: ShoppingCart, color: 'bg-emerald-50 text-emerald-600' },
  { id: 4, type: 'bill', name: 'Supplier Bill — Kigali Wholesalers', meta: 'Goods restocking · Yesterday', amount: '−135,000 RWF', status: 'Partial', icon: Receipt, color: 'bg-amber-50 text-amber-600' },
  { id: 5, type: 'stock', name: 'Stock Load — 12 products', meta: 'From purchase bill #PO-044 · Apr 19', amount: '+stock', status: 'Logged', icon: Package, color: 'bg-slate-50 text-slate-600' },
];

export function RecentTransactions() {
  return (
    <Card className="border-slate-200 financo-shadow overflow-hidden">
      <CardHeader className="border-b border-slate-50 bg-slate-50/30">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-serif font-bold text-slate-900">Recent Transactions</CardTitle>
          <button className="text-xs font-bold text-financo-green hover:underline">View All →</button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-100">
          {TRANSACTIONS.map((txn) => (
            <div key={txn.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${txn.color}`}>
                <txn.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate group-hover:text-financo-green transition-colors">{txn.name}</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-medium">{txn.meta}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-sm font-mono font-bold ${txn.amount.startsWith('+') ? 'text-emerald-600' : txn.amount.startsWith('−') ? 'text-red-500' : 'text-slate-500'}`}>
                  {txn.amount}
                </p>
                <Badge variant="outline" className={`mt-1 h-5 text-[9px] font-mono uppercase tracking-widest border-none ${
                    txn.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 
                    txn.status === 'Overdue' ? 'bg-red-50 text-red-700' : 
                    txn.status === 'Partial' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                  {txn.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
