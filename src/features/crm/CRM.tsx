import * as React from "react";
import { LeadTable } from "./components/LeadTable";
import { Button } from "@/components/ui/button";
import { Plus, Download, Filter } from "lucide-react";

export default function CRM() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">CRM & Pipeline</h1>
          <p className="text-slate-500 mt-2">Manage your relationships and track your sales pipeline efficiency.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2">
            <Plus className="w-4 h-4" /> New Lead
          </Button>
        </div>
      </div>

      <LeadTable />
    </div>
  );
}
