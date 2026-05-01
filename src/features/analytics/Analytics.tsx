import * as React from "react";
import { RevenueChart } from "./components/RevenueChart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Target, Activity } from "lucide-react";

export default function Analytics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Analytics Explorer</h1>
        <p className="text-slate-500 mt-2">Deep dive into your organization's performance metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Conversion Rate', value: '3.2%', icon: Target, trend: '+0.4%' },
          { label: 'Avg. Deal Size', value: '$12,400', icon: TrendingUp, trend: '+12%' },
          { label: 'Churn Rate', value: '1.2%', icon: Activity, trend: '-0.1%' },
          { label: 'Active Sessions', value: '1,420', icon: Users, trend: '+8%' },
        ].map((metric) => (
          <Card key={metric.label} className="border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <metric.icon className="w-4 h-4 text-slate-600" />
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  {metric.trend}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                <h4 className="text-xl font-bold text-slate-900">{metric.value}</h4>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Quick Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 italic text-sm text-indigo-700">
                "AI Observation: Project 'Phoenix' is trending 15% faster than average cloud migrations."
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 italic text-sm text-emerald-700">
                "Growth Alert: New leads from LinkedIn have increased by 40% this week."
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
