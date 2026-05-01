import * as React from "react";
import { useState, useEffect } from "react";
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, Search, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function SuperAdminDashboard() {
  const { logout, user } = useAuth();
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [filter, setFilter] = useState("pending");

  useEffect(() => {
    const q = query(collection(db, "businesses"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bizList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBusinesses(bizList);
    });
    return () => unsubscribe();
  }, []);

  const handleStatusChange = async (bizId: string, status: string) => {
    try {
      await updateDoc(doc(db, "businesses", bizId), { status });
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status.");
    }
  };

  const filteredBusinesses = businesses.filter(b => b.status === filter);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">System Admin</h1>
            <p className="text-slate-500">Manage business registrations and approvals.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">{user?.email}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">SuperAdmin Access</p>
            </div>
            <Button variant="outline" size="sm" onClick={logout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </header>

        <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
          {['pending', 'active', 'suspended', 'rejected'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                filter === s 
                ? 'bg-ledger-900 text-white' 
                : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {s} ({businesses.filter(b => b.status === s).length})
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          {filteredBusinesses.map((biz) => (
            <Card key={biz.id} className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{biz.name}</h3>
                    <Badge variant="outline" className="text-[10px] font-mono h-5 uppercase">
                      {biz.planId}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500 space-y-1">
                    <p>Owner: {biz.email}</p>
                    <p>Phone: {biz.phone}</p>
                    <p>Registered: {biz.createdAt?.toDate?.()?.toLocaleDateString() || 'N/A'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {biz.status === 'pending' && (
                    <>
                      <Button 
                        onClick={() => handleStatusChange(biz.id, 'active')}
                        className="bg-financo-green hover:bg-emerald-600 text-white gap-2 h-10 px-4"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Approve
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => handleStatusChange(biz.id, 'rejected')}
                        className="text-red-500 border-red-100 hover:bg-red-50 gap-2 h-10 px-4"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </Button>
                    </>
                  )}
                  {biz.status === 'active' && (
                    <Button 
                      variant="outline"
                      onClick={() => handleStatusChange(biz.id, 'suspended')}
                      className="text-amber-500 border-amber-100 hover:bg-amber-50 gap-2 h-10 px-4"
                    >
                      <Clock className="w-4 h-4" />
                      Suspend
                    </Button>
                  )}
                  {biz.status === 'suspended' && (
                    <Button 
                      onClick={() => handleStatusChange(biz.id, 'active')}
                      className="bg-financo-green hover:bg-emerald-600 text-white gap-2 h-10 px-4"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Re-activate
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredBusinesses.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-400 text-sm">No businesses found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
