import { AppLayout } from "@/components/layout/AppLayout";
import { CreditCard, Wallet, Bitcoin } from "lucide-react";

const paymentMethods = [
  { id: 1, name: "Credit/Debit Card", icon: CreditCard, color: "text-blue-500", desc: "Instant deposit via Stripe" },
  { id: 2, name: "Crypto", icon: Bitcoin, color: "text-orange-500", desc: "BTC, ETH, LTC, USDT" },
  { id: 3, name: "PayPal", icon: Wallet, color: "text-indigo-500", desc: "Available for verified users" },
];

export default function AddFunds() {
  return (
    <AppLayout>
       <div className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-bold font-display text-white mb-3">Add Funds</h2>
          <p className="text-muted-foreground text-lg">Choose a payment method to top up your account balance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {paymentMethods.map((method) => (
            <div 
              key={method.id}
              className="group cursor-pointer bg-card border border-white/10 hover:border-primary/50 hover:bg-secondary/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${method.color} group-hover:scale-110 transition-transform`}>
                <method.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{method.name}</h3>
              <p className="text-sm text-muted-foreground">{method.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-8 border border-white/5 text-center">
           <div className="max-w-md mx-auto space-y-4">
             <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500 mb-4">
               <Wallet className="w-8 h-8" />
             </div>
             <h3 className="text-xl font-bold text-white">Secure Payments</h3>
             <p className="text-muted-foreground">
               This is a demo page. In a real application, clicking the cards above would redirect to payment gateways like Stripe or Coinbase Commerce.
             </p>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
