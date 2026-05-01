import * as React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const data = [
  { name: 'Apr 01', value: 18000 },
  { name: 'Apr 05', value: 22000 },
  { name: 'Apr 10', value: 31000 },
  { name: 'Apr 15', value: 15000 },
  { name: 'Apr 20', value: 28000 },
  { name: 'Apr 25', value: 42000 },
  { name: 'Apr 30', value: 47500 },
];

export function RevenueChart() {
  return (
    <Card className="border-slate-200 financo-shadow rounded-2xl overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-serif font-bold text-slate-900 leading-none flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-financo-green" />
            Daily Revenue — April 2025
          </CardTitle>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1.5 ml-4">Real-time settlement data</p>
        </div>
        <div className="flex gap-2">
          <div className="px-2 py-1 rounded bg-slate-50 border border-slate-100 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">30 DAYS</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#27AE60" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#27AE60" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#94a3b8', fontFamily: 'JetBrains Mono' }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#94a3b8', fontFamily: 'JetBrains Mono' }}
                tickFormatter={(value) => `${value/1000}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0B0F17',
                  borderRadius: '12px', 
                  border: 'none',
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                  color: '#fff'
                }}
                itemStyle={{ color: '#27AE60', fontWeight: 'bold', fontFamily: 'JetBrains Mono' }}
                labelStyle={{ color: '#94a3b8', marginBottom: '4px', fontSize: '10px', textTransform: 'uppercase' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#27AE60" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
                animationDuration={1500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
