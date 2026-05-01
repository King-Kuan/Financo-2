import * as React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { motion } from "motion/react";
import { Building2, ArrowRight } from "lucide-react";

export function BusinessRegistration() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    businessName: "",
    phone: "",
    plan: "growth"
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    try {
      const bizId = `biz_${Math.random().toString(36).substr(2, 9)}`;
      
      // 1. Create Business Document
      await setDoc(doc(db, "businesses", bizId), {
        name: formData.businessName,
        ownerUid: user.uid,
        email: user.email,
        phone: formData.phone,
        planId: formData.plan,
        status: "pending",
        createdAt: serverTimestamp()
      });

      // 2. Update User Document
      await setDoc(doc(db, "users", user.uid), {
        name: user.displayName || user.name || "Owner",
        email: user.email,
        role: "owner",
        bizId: bizId,
        isActive: true,
        createdAt: serverTimestamp()
      });

      window.location.reload(); // Force refresh to trigger state change in App.tsx
    } catch (error) {
      console.error("Error registering business:", error);
      alert("Failed to register business. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-2xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-financo-green rounded-xl flex items-center justify-center text-white">
            <Building2 className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-slate-900">Register Business</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="businessName">Business Name</Label>
            <Input 
              id="businessName"
              placeholder="e.g. Kigali Fresh Mart"
              required
              value={formData.businessName}
              onChange={(e) => setFormData({...formData, businessName: e.target.value})}
              className="h-12 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number (MoMo Registered)</Label>
            <Input 
              id="phone"
              type="tel"
              placeholder="+250 788 XXX XXX"
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="h-12 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label>Selected Plan</Label>
            <div className="grid grid-cols-3 gap-2">
              {['starter', 'growth', 'scale'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFormData({...formData, plan: p})}
                  className={`p-3 rounded-xl border-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    formData.plan === p 
                    ? 'border-financo-green bg-emerald-50 text-emerald-700' 
                    : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <Button 
            disabled={loading}
            className="w-full bg-ledger-900 hover:bg-ledger-800 text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            {loading ? "Registering..." : "Submit for Approval"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
