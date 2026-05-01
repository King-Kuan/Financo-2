import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, ArrowRight } from "lucide-react";

const ALERTS = [
  { id: 1, name: 'Indomie Instant Noodles', level: 'Critical', count: '4 left', color: 'bg-red-50 text-red-600', dot: 'bg-red-500' },
  { id: 2, name: 'Cooking Oil 5L', level: 'Critical', count: '2 left', color: 'bg-red-50 text-red-600', dot: 'bg-red-500' },
  { id: 3, name: 'Sugar 50kg', level: 'Warning', count: '8 left', color: 'bg-amber-50 text-amber-600', dot: 'bg-amber-500' },
  { id: 4, name: 'Flour 25kg', level: 'Warning', count: '11 left', color: 'bg-amber-50 text-amber-600', dot: 'bg-amber-500' },
];

export function StockAlerts() {
  return (
    <Card className="border-slate-200 financo-shadow">
      <CardHeader className="pb-3 border-b border-slate-50">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-serif font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            Stock Alerts
          </CardTitle>
          <Badge className="bg-red-500 text-white border-none font-mono text-[10px]">3 IMPORTANT</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-50">
          {ALERTS.map((alert) => (
            <div key={alert.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors group cursor-pointer">
              <div className={`w-2 h-2 rounded-full ${alert.dot} group-hover:scale-125 transition-transform`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800">{alert.name}</p>
                <p className={`text-[10px] uppercase tracking-widest font-bold mt-0.5 ${alert.color.split(' ')[1]}`}>
                  {alert.level} · {alert.count}
                </p>
              </div>
              <button className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-ledger-900 group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="p-4 bg-slate-50/50 border-t border-slate-100">
           <button className="w-full text-center text-xs font-bold text-slate-500 hover:text-ledger-900 transition-colors">
             Manage Inventory Thresholds
           </button>
        </div>
      </CardContent>
    </Card>
  );
}
