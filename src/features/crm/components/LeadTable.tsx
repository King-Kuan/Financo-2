import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useCRMStore } from "@/store/useCRMStore";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, ExternalLink } from "lucide-react";

export function LeadTable() {
  const { leads } = useCRMStore();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'negotiating': return 'bg-orange-100 text-orange-700 hover:bg-orange-100';
      case 'won': return 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100';
      case 'lost': return 'bg-red-100 text-red-700 hover:bg-red-100';
      default: return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/50">
            <TableHead className="font-bold text-slate-900">Company</TableHead>
            <TableHead className="font-bold text-slate-900">Contact</TableHead>
            <TableHead className="font-bold text-slate-900">Value</TableHead>
            <TableHead className="font-bold text-slate-900">Status</TableHead>
            <TableHead className="font-bold text-slate-900">Last Active</TableHead>
            <TableHead className="w-[80px] text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors">
              <TableCell className="font-medium text-slate-900">{lead.company}</TableCell>
              <TableCell className="text-slate-600">
                <div>{lead.contactName}</div>
                <div className="text-xs text-slate-400 font-normal">{lead.email}</div>
              </TableCell>
              <TableCell className="text-slate-900 font-semibold">
                ${lead.value.toLocaleString()}
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className={getStatusColor(lead.status)}>
                  {lead.status.toUpperCase()}
                </Badge>
              </TableCell>
              <TableCell className="text-slate-500 text-sm">{lead.lastInteraction}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" className="text-slate-400">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
