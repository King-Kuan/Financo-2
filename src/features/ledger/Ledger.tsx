import * as React from "react";
import { NexusCard } from "@/components/nexus/NexusCard";
import { formatCurrency } from "@/utils/formatCurrency";

const LEDGER_ENTRIES = [
  { desc: 'Sale #1042', acc: 'Cash / MOMO', debit: 47500, credit: 0, bal: 47500 },
  { desc: 'COGS — Sale #1042', acc: 'Cost of Goods', debit: 23100, credit: 0, bal: 24400 },
  { desc: 'Inventory reduce — Sale #1042', acc: 'Inventory Asset', debit: 0, credit: 23100, bal: 1300 },
  { desc: 'Sales Revenue — #1042', acc: 'Revenue', debit: 0, credit: 47500, bal: 48800 },
  { desc: 'Supplier Bill PO-044', acc: 'Accounts Payable', debit: 135000, credit: 0, bal: -86200 },
];

export default function Ledger() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">General Ledger</h1>
        <p className="text-slate-500 mt-2">Double-entry bookkeeping for full financial accuracy.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1fr] bg-slate-50 py-3 px-6 border-b border-slate-200 font-mono text-[10px] uppercase font-bold tracking-widest text-slate-400">
          <div>Description</div>
          <div>Account</div>
          <div className="text-right">Debit</div>
          <div className="text-right">Credit</div>
          <div className="text-right">Balance</div>
        </div>
        
        <div className="divide-y divide-slate-100">
          {LEDGER_ENTRIES.map((entry, i) => (
            <div key={i} className="grid grid-cols-[2fr_1.5fr_1fr_1fr_1fr] py-4 px-6 hover:bg-slate-50 transition-colors text-sm items-center">
              <div className="font-medium text-slate-900">{entry.desc}</div>
              <div className="text-slate-500 font-medium">{entry.acc}</div>
              <div className={`text-right font-mono ${entry.debit > 0 ? 'text-financo-red font-bold' : 'text-slate-300'}`}>
                {entry.debit > 0 ? entry.debit.toLocaleString() : '—'}
              </div>
              <div className={`text-right font-mono ${entry.credit > 0 ? 'text-financo-green font-bold' : 'text-slate-300'}`}>
                {entry.credit > 0 ? entry.credit.toLocaleString() : '—'}
              </div>
              <div className="text-right font-mono font-bold text-slate-900">
                {entry.bal.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-slate-50/50 py-3 px-6 text-[10px] font-mono text-slate-400 border-t border-slate-200">
          Double-entry ledger · Every RWF in = every RWF out · Reconciliation runs at midnight
        </div>
      </div>
    </div>
  );
}
