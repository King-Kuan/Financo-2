import * as React from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { LogIn, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function AuthScreen() {
  const { loginWithGoogle, user, isAdmin } = useAuth();

  const handleClaimAdmin = async () => {
    if (!user) return;
    try {
      await setDoc(doc(db, "admins", user.uid), {
        email: user.email,
        claimedAt: new Date()
      });
      window.location.reload();
    } catch (error) {
      console.error("Error claiming admin:", error);
      alert("Failed to claim admin. Use Firebase console to add your UID to the 'admins' collection.");
    }
  };

  return (
    <div className="min-h-screen bg-ledger-950 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-ledger-900 border border-ledger-800 rounded-3xl p-8 shadow-2xl text-center"
      >
        <div className="w-16 h-16 bg-financo-green rounded-2xl mx-auto flex items-center justify-center text-white text-3xl font-serif font-bold mb-6 shadow-xl shadow-financo-green/20">
          F
        </div>
        <h1 className="text-3xl font-serif font-bold text-white mb-2">Welcome to Financo</h1>
        <p className="text-slate-400 mb-8">The high-performance financial operating system for your business.</p>
        
        {!user ? (
          <Button 
            onClick={loginWithGoogle}
            className="w-full bg-white text-ledger-950 hover:bg-slate-100 h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform active:scale-95"
          >
            <LogIn className="w-5 h-5" />
            Continue with Google
          </Button>
        ) : (
          <div className="space-y-4">
            <p className="text-emerald-400 text-sm font-medium">Signed in as {user.email}</p>
            {user.email === 'fridomiamovement@gmail.com' && !isAdmin && (
              <Button 
                onClick={handleClaimAdmin}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                <ShieldAlert className="w-5 h-5" />
                Claim SuperAdmin Rights
              </Button>
            )}
            <p className="text-slate-500 text-xs italic">
              Redirecting you to your business dashboard...
            </p>
          </div>
        )}
        
        <p className="mt-8 text-xs text-slate-500 uppercase tracking-widest font-mono">
          The Palace Tech House
        </p>
      </motion.div>
    </div>
  );
}
