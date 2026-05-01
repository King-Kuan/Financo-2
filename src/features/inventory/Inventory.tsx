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
import { Search, Plus, Filter, Download, MoreHorizontal } from "lucide-react";
import { NexusBadge } from "@/components/nexus/NexusBadge";
import { formatCurrency } from "@/utils/formatCurrency";

const MOCK_INVENTORY = [
  { id: 'INV-001', name: 'Cooking Oil 5L', category: 'Groceries', price: 7500, cost: 5200, stock: 2, status: 'Critical' },
  { id: 'INV-002', name: 'Sugar 50kg', category: 'Groceries', price: 52000, cost: 42000, stock: 8, status: 'Low' },
  { id: 'INV-003', name: 'Flour 25kg', category: 'Groceries', price: 22000, cost: 16500, stock: 11, status: 'Low' },
  { id: 'INV-004', name: 'Indomie Noodles', category: 'Groceries', price: 3500, cost: 2400, stock: 4, status: 'Critical' },
  { id: 'INV-005', name: 'Rice 25kg', category: 'Groceries', price: 28000, cost: 21000, stock: 34, status: 'OK' },
  { id: 'INV-006', name: 'Mineral Water 1.5L', category: 'Beverages', price: 500, cost: 320, stock: 120, status: 'OK' },
];

export default function Inventory() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Product Inventory</h1>
          <p className="text-slate-500 mt-2">Manage stock levels and track product performance.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="h-10 px-4 rounded-xl border-2 border-slate-200">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
          <Button className="h-10 px-6 rounded-xl bg-financo-green hover:bg-emerald-600 text-white font-bold shadow-lg shadow-financo-green/20 transition-all active:scale-95">
            <Plus className="w-4 h-4 mr-2" /> Add Product
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden financo-shadow">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Filter inventory..." className="pl-9 h-10 bg-slate-50 border-none rounded-lg" />
          </div>
          <Button variant="ghost" size="icon" className="text-slate-400">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50">
              <TableHead className="font-mono text-[10px] uppercase font-bold tracking-widest text-slate-400">SKU</TableHead>
              <TableHead className="font-bold text-slate-900">Product</TableHead>
              <TableHead className="font-bold text-slate-900 text-center">Stock</TableHead>
              <TableHead className="font-bold text-slate-900">Price</TableHead>
              <TableHead className="font-bold text-slate-900">Unit Cost</TableHead>
              <TableHead className="font-bold text-slate-900">Status</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_INVENTORY.map((item) => (
              <TableRow key={item.id} className="hover:bg-slate-50/50">
                <TableCell className="font-mono text-[11px] text-slate-400">{item.id}</TableCell>
                <TableCell>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">{item.category}</p>
                </TableCell>
                <TableCell className="text-center font-bold text-slate-700">{item.stock}</TableCell>
                <TableCell className="font-mono font-bold text-financo-green">{formatCurrency(item.price, 'RWF')}</TableCell>
                <TableCell className="font-mono text-slate-500">{formatCurrency(item.cost, 'RWF')}</TableCell>
                <TableCell>
                  <NexusBadge 
                    variant={item.status === 'Critical' ? 'error' : item.status === 'Low' ? 'warning' : 'success'}
                  >
                    {item.status}
                  </NexusBadge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="text-slate-400">
                    <MoreHorizontal className="w-4 h-4" />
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
