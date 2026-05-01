import * as React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Download, Plus, FileText } from "lucide-react";
import { NexusBadge } from "@/components/nexus/NexusBadge";
import { formatCurrency } from "@/utils/formatCurrency";

const MOCK_INVOICES = [
  { id: 'INV-089', client: 'Rubavu Traders', amount: 82000, due: '2025-04-01', status: 'Overdue' },
  { id: 'INV-088', client: 'Musanze Shop', amount: 55000, due: '2025-04-20', status: 'Paid' },
  { id: 'QUO-012', client: 'Nyanza Stores', amount: 38500, due: '2025-04-28', status: 'Pending' },
  { id: 'INV-087', client: 'Huye Supermarket', amount: 29000, due: '2025-05-10', status: 'Sent' },
];

export default function Invoices() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Invoices & Quotations</h1>
          <p className="text-slate-500 mt-2">Manage your receivables and professional billing.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-xl border-slate-200 border-2 gap-2 h-10 px-4 font-bold text-slate-600">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button className="bg-financo-green hover:bg-emerald-600 text-white rounded-xl gap-2 h-10 px-6 font-bold shadow-lg shadow-financo-green/20">
            <Plus className="w-4 h-4" /> New Invoice
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden financo-shadow">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50">
              <TableHead className="font-mono text-[10px] uppercase font-bold tracking-widest text-slate-400">Invoice #</TableHead>
              <TableHead className="font-bold text-slate-900">Client</TableHead>
              <TableHead className="font-bold text-slate-900">Amount</TableHead>
              <TableHead className="font-bold text-slate-900">Due Date</TableHead>
              <TableHead className="font-bold text-slate-900">Status</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_INVOICES.map((inv) => (
              <TableRow key={inv.id} className="hover:bg-slate-50/50 group">
                <TableCell className="font-mono text-[11px] text-slate-400">{inv.id}</TableCell>
                <TableCell className="font-bold text-slate-900">{inv.client}</TableCell>
                <TableCell className="font-mono font-bold text-slate-900">{formatCurrency(inv.amount, 'RWF')}</TableCell>
                <TableCell className={`text-xs font-medium ${inv.status === 'Overdue' ? 'text-financo-red font-bold' : 'text-slate-500'}`}>
                  {inv.due}
                </TableCell>
                <TableCell>
                  <NexusBadge 
                    variant={inv.status === 'Paid' ? 'success' : inv.status === 'Overdue' ? 'error' : inv.status === 'Pending' ? 'warning' : 'secondary'}
                  >
                    {inv.status}
                  </NexusBadge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <FileText className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
