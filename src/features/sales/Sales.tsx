import * as React from "react";
import { NexusCard } from "@/components/nexus/NexusCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, ShoppingCart, Trash2 } from "lucide-react";
import { formatCurrency } from "@/utils/formatCurrency";

const MOCK_PRODUCTS = [
  { id: '1', name: 'Cooking Oil 5L', price: 7500, stock: 2, category: 'Groceries' },
  { id: '2', name: 'Sugar 50kg', price: 52000, stock: 8, category: 'Groceries' },
  { id: '3', name: 'Flour 25kg', price: 22000, stock: 11, category: 'Groceries' },
  { id: '4', name: 'Indomie Noodles', price: 3500, stock: 4, category: 'Groceries' },
  { id: '5', name: 'Rice 25kg', price: 28000, stock: 34, category: 'Groceries' },
  { id: '6', name: 'Mineral Water 1.5L', price: 500, stock: 120, category: 'Beverages' },
];

export default function Sales() {
  const [cart, setCart] = React.useState<any[]>([]);

  const addToCart = (product: any) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="flex gap-8 h-[calc(100vh-10rem)]">
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif font-bold">New Sale</h2>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Search products..." className="pl-9 bg-white rounded-xl h-11" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 overflow-y-auto pr-2 no-scrollbar">
          {MOCK_PRODUCTS.map(product => (
            <NexusCard 
              key={product.id} 
              className="p-4 cursor-pointer hover:border-financo-green hover:shadow-lg transition-all active:scale-95"
              onClick={() => addToCart(product)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{product.category}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${product.stock < 5 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                  {product.stock} left
                </span>
              </div>
              <h4 className="font-bold text-slate-800 mb-4">{product.name}</h4>
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-financo-green">{formatCurrency(product.price, 'RWF')}</span>
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-financo-green group-hover:text-white transition-colors">
                  <Plus className="w-4 h-4" />
                </div>
              </div>
            </NexusCard>
          ))}
        </div>
      </div>

      <div className="w-96 flex flex-col gap-4">
        <NexusCard className="flex-1 flex flex-col p-6 overflow-hidden">
          <div className="flex items-center gap-2 mb-6">
            <ShoppingCart className="w-5 h-5 text-ledger-900" />
            <h3 className="font-serif font-bold text-lg">Current Cart</h3>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 no-scrollbar">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-8">
                <ShoppingCart className="w-12 h-12 mb-4 opacity-10" />
                <p className="text-sm">Cart is empty.<br/>Select products to start.</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-3 pb-4 border-b border-slate-100 last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">{item.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500">{item.qty} × {formatCurrency(item.price, 'RWF')}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-sm font-mono font-bold text-slate-900">{formatCurrency(item.price * item.qty, 'RWF')}</span>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Subtotal</span>
              <span className="font-mono text-slate-900">{formatCurrency(total, 'RWF')}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="font-serif font-bold text-lg">Total</span>
              <span className="font-mono font-bold text-2xl text-financo-green">{formatCurrency(total, 'RWF')}</span>
            </div>
            <Button className="w-full h-14 bg-financo-green hover:bg-emerald-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-financo-green/20 active:scale-95 transition-all">
              Complete Sale
            </Button>
          </div>
        </NexusCard>
      </div>
    </div>
  );
}
