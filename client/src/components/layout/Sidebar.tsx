import { Link, useLocation } from "wouter";
import { LayoutDashboard, List, ShoppingCart, Wallet, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "New Order", href: "/", icon: Zap },
  { name: "Services", href: "/services", icon: List },
  { name: "Orders", href: "/orders", icon: ShoppingCart },
  { name: "Add Funds", href: "/add-funds", icon: Wallet },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="hidden lg:flex h-screen w-72 flex-col fixed left-0 top-0 bottom-0 bg-card border-r border-border/40 z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center shadow-lg shadow-primary/20">
          <LayoutDashboard className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold font-display tracking-tight text-white">
          Turbo<span className="text-primary">SMM</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 py-4">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 cursor-pointer group",
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/25 translate-x-1"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white hover:translate-x-1"
                )}
              >
                <item.icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-white" : "text-muted-foreground group-hover:text-white"
                  )}
                />
                <span className="font-medium text-sm">{item.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-white/10 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-primary/20 blur-2xl rounded-full -translate-y-1/2 translate-x-1/2" />
          <h4 className="text-white font-medium relative z-10">Need Help?</h4>
          <p className="text-xs text-muted-foreground mt-1 relative z-10 mb-3">
            Contact support for any issues with your orders.
          </p>
          <button className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-colors w-full">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
