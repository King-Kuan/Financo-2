import * as React from "react";
import { FileText, Folder, Star, Clock, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const DOCS = [
  { id: '1', title: 'Product Roadmap Q4', icon: FileText, category: 'Strategy' },
  { id: '2', title: 'Technical Stack Overview', icon: FileText, category: 'Engineering' },
  { id: '3', title: 'Brand Guidelines 2026', icon: FileText, category: 'Design' },
  { id: '4', title: 'Customer Success Playbook', icon: FileText, category: 'Operations' },
];

export function DocSidebar() {
  return (
    <div className="w-64 border-r border-slate-200 h-full p-4 space-y-6">
      <div>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            className="w-full bg-slate-100 border-none rounded-lg pl-9 h-9 text-sm focus:ring-2 focus:ring-indigo-500"
            placeholder="Search docs..."
          />
        </div>
        <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white rounded-lg h-9 text-sm font-medium hover:bg-slate-800 transition-colors">
          <Plus className="w-4 h-4" /> New Document
        </button>
      </div>

      <div className="space-y-1">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">Favorites</h4>
        <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-100 text-sm font-medium text-slate-600">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> System Specs
        </button>
        <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-100 text-sm font-medium text-slate-600">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> Q3 Report
        </button>
      </div>

      <div className="space-y-1">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">Collections</h4>
        {['Marketing', 'Design', 'Engineering', 'HR'].map(folder => (
          <button key={folder} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-100 text-sm font-medium text-slate-600">
            <Folder className="w-4 h-4 text-slate-400" /> {folder}
          </button>
        ))}
      </div>
    </div>
  );
}
