import { Bell, Search, UserCircle } from "lucide-react";
import { useUser } from "@/hooks/use-smm";

export function Header() {
  const { data: user } = useUser();

  return (
    <header className="h-20 border-b border-border/40 bg-background/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
      {/* Search Bar - Visual only for this demo */}
      <div className="relative w-96 hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <input
          type="text"
          placeholder="Search services..."
          className="w-full bg-secondary/50 border border-transparent focus:border-primary/50 focus:bg-secondary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-all outline-none"
        />
      </div>

      <div className="flex items-center gap-6 ml-auto">
        {/* Balance Card */}
        <div className="hidden sm:flex items-center gap-3 bg-card border border-border/50 px-4 py-2 rounded-xl shadow-sm">
          <div className="flex flex-col items-end">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Balance</span>
            <span className="text-lg font-bold font-display text-primary">
              ${user?.balance || "0.00"}
            </span>
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>
          
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-purple-500 p-[2px] cursor-pointer hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
               <UserCircle className="w-full h-full text-muted-foreground/50" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
