import { AppLayout } from "@/components/layout/AppLayout";
import { useServices } from "@/hooks/use-smm";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";

export default function Services() {
  const { data: services, isLoading } = useServices();
  const [search, setSearch] = useState("");

  const filteredServices = services?.filter(
    (s) => 
      s.name.toLowerCase().includes(search.toLowerCase()) || 
      s.id.toString().includes(search)
  );

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-black font-display text-white tracking-tight uppercase">Services List</h2>
            <p className="text-slate-400 font-bold">Discover high-quality social boosts for your brand</p>
          </div>
          
          <div className="relative group w-full md:w-96">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-focus-within:bg-primary/40 transition-all opacity-0 group-focus-within:opacity-100"></div>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors w-5 h-5 z-10" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search by ID or name..."
              className="relative w-full bg-white/5 border-2 border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white font-bold placeholder:text-slate-600 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all z-10 hover:bg-white/10"
            />
          </div>
        </div>

        {isLoading ? (
           <div className="flex flex-col items-center justify-center h-96 space-y-4">
             <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/20 border-t-primary"></div>
             <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Loading Services</p>
           </div>
        ) : (
          <div className="glass-panel rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-8 py-6 font-black text-slate-400 uppercase tracking-widest text-[10px]">ID</th>
                    <th className="px-8 py-6 font-black text-slate-400 uppercase tracking-widest text-[10px]">Service Name</th>
                    <th className="px-8 py-6 font-black text-slate-400 uppercase tracking-widest text-[10px]">Rate per 1k</th>
                    <th className="px-8 py-6 font-black text-slate-400 uppercase tracking-widest text-[10px]">Min / Max</th>
                    <th className="px-8 py-6 font-black text-slate-400 uppercase tracking-widest text-[10px]">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredServices?.map((service) => (
                    <tr key={service.id} className="hover:bg-white/5 transition-all duration-300 group">
                      <td className="px-8 py-6 font-black text-slate-600 group-hover:text-slate-400">#{service.id}</td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-black text-white text-base tracking-tight group-hover:text-primary transition-colors">{service.name}</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">High Retention • Fast Delivery</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="inline-flex items-center gap-1 bg-primary/20 text-primary px-3 py-1.5 rounded-xl font-black text-lg shadow-lg shadow-primary/10">
                          <span className="text-sm opacity-60">$</span>
                          {service.rate}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase">
                          <span className="bg-white/5 px-2 py-1 rounded-lg">{service.min.toLocaleString()}</span>
                          <span className="opacity-30">/</span>
                          <span className="bg-white/5 px-2 py-1 rounded-lg">{service.max.toLocaleString()}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="bg-slate-800 text-slate-400 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider group-hover:bg-slate-700 transition-colors">
                          Cat #{service.categoryId}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredServices?.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-8 py-32 text-center">
                        <div className="max-w-xs mx-auto space-y-4">
                          <div className="bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                            <Search className="text-slate-700 w-10 h-10" />
                          </div>
                          <p className="text-slate-500 font-black uppercase tracking-widest text-sm">No results found</p>
                          <p className="text-xs text-slate-600 font-medium">Try searching for something else or browse different categories.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
