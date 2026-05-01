import * as React from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { MessageSquare, Phone, Clock, AlertTriangle, LogOut } from "lucide-react";
import { motion } from "motion/react";

interface PendingApprovalProps {
  status?: string;
}

export function PendingApproval({ status = "pending" }: PendingApprovalProps) {
  const { logout } = useAuth();
  
  const statusConfig = {
    pending: {
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-50",
      title: "Approval Pending",
      desc: "Your registration has been received. To activate your account, please complete the steps below.",
    },
    suspended: {
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-50",
      title: "Account Suspended",
      desc: "Your subscription has expired or your account has been suspended. Please contact us to restore access.",
    },
    rejected: {
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-50",
      title: "Registration Rejected",
      desc: "Unfortunately, your business registration was not approved. Please contact support for details.",
    }
  };

  const content = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

  const Icon = content.icon;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-2xl text-center"
      >
        <div className={`w-16 h-16 ${content.bg} ${content.color} rounded-2xl mx-auto flex items-center justify-center mb-6`}>
          <Icon className="w-8 h-8" />
        </div>
        
        <h1 className="text-2xl font-serif font-bold text-slate-900 mb-2">{content.title}</h1>
        <p className="text-slate-500 text-sm mb-8 leading-relaxed">{content.desc}</p>

        <div className="space-y-4 text-left mb-8">
          <div className="flex gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-6 h-6 bg-financo-green rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0">1</div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Send your payment proof (MoMo screenshot) to our team.
            </p>
          </div>
          <div className="flex gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-6 h-6 bg-financo-green rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0">2</div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Contact us on WhatsApp: <strong>+25079261213</strong>
            </p>
          </div>
          <div className="flex gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="w-6 h-6 bg-financo-green rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0">3</div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Our team will verify and activate your account within 24 hours.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button 
            asChild
            className="w-full bg-financo-green hover:bg-emerald-600 text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <a href="https://wa.me/25079261213" target="_blank" rel="noopener noreferrer">
              <MessageSquare className="w-4 h-4" />
              Contact on WhatsApp
            </a>
          </Button>
          <Button 
            variant="ghost" 
            onClick={logout}
            className="w-full text-slate-400 hover:text-slate-600 flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
        
        <p className="mt-8 text-[10px] text-slate-400 uppercase tracking-widest font-mono">
          Financo · The Palace Tech House
        </p>
      </motion.div>
    </div>
  );
}
