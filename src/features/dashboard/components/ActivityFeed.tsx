import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const ACTIVITIES = [
  {
    id: 1,
    user: { name: 'Sarah Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    action: 'updated the Phoenix Initiative documentation',
    time: '12m ago',
  },
  {
    id: 2,
    user: { name: 'Mark Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark' },
    action: 'approved the Q3 Roadmap',
    time: '45m ago',
  },
  {
    id: 3,
    user: { name: 'Alex Rivera', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    action: 'sent a new invoice to Client Global',
    time: '2h ago',
  },
  {
    id: 4,
    user: { name: 'Emma Watson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
    action: 'completed the user testing for V2',
    time: '5h ago',
  },
];

export function ActivityFeed() {
  return (
    <Card className="col-span-1 border-slate-200">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {ACTIVITIES.map((activity) => (
            <div key={activity.id} className="flex gap-4">
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarImage src={activity.user.avatar} />
                <AvatarFallback>{activity.user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-900">{activity.user.name}</span>{' '}
                  {activity.action}
                </p>
                <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
