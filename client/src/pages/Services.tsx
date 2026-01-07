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
            <h2 className="text-4xl font-black font-display text-white tracking-tight uppercase tracking-tighter">Services List</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Premium Boost Catalog</p>
          </div>
          
          <div className="relative group w-full md:w-96">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-focus-within:bg-primary/40 transition-all opacity-0 group-focus-within:opacity-100"></div>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary transition-colors w-5 h-5 z-10" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search services..."
              className="relative w-full bg-white/5 border-2 border-white/5 rounded-2xl pl-12 pr-5 py-4 text-white font-black placeholder:text-slate-700 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all z-10 hover:bg-white/10 uppercase tracking-tight"
            />
          </div>
        </div>

        {isLoading ? (
           <div className="flex flex-col items-center justify-center h-96 space-y-4">
             <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary/10 border-t-primary"></div>
             <p className="text-slate-600 font-black uppercase tracking-widest text-[10px]">Synchronizing Catalog</p>
           </div>
        ) : (
          <div className="glass-panel rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-8 py-7 font-black text-slate-500 uppercase tracking-widest text-[10px]">ID</th>
                    <th className="px-8 py-7 font-black text-slate-500 uppercase tracking-widest text-[10px]">Service details</th>
                    <th className="px-8 py-7 font-black text-slate-500 uppercase tracking-widest text-[10px]">Pricing</th>
                    <th className="px-8 py-7 font-black text-slate-500 uppercase tracking-widest text-[10px]">Limits</th>
                    <th className="px-8 py-7 font-black text-slate-500 uppercase tracking-widest text-[10px]">Catalog</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {(filteredServices as any[])?.map((service) => (
                    <tr key={service.id} className="hover:bg-white/5 transition-all duration-500 group">
                      <td className="px-8 py-7 font-black text-slate-700 group-hover:text-slate-500 transition-colors">#{service.id}</td>
                      <td className="px-8 py-7">
                        <div className="flex flex-col">
                          <span className="font-black text-white text-lg tracking-tight group-hover:text-primary transition-all group-hover:translate-x-1 inline-block">{service.name}</span>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-1.5 py-0.5 rounded">Stable</span>
                            <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest bg-blue-500/10 px-1.5 py-0.5 rounded">Instant</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-7">
                        <div className="inline-flex items-center gap-1 bg-primary/10 text-primary px-4 py-2 rounded-2xl font-black text-xl shadow-lg shadow-primary/5 group-hover:shadow-primary/20 transition-all">
                          <span className="text-xs opacity-50">$</span>
                          {service.rate}
                        </div>
                      </td>
                      <td className="px-8 py-7">
                        <div className="flex items-center gap-2 text-slate-500 font-black text-[10px] uppercase tracking-tighter">
                          <span className="bg-white/5 px-2 py-1.5 rounded-xl border border-white/5">{service.min.toLocaleString()}</span>
                          <span className="opacity-20 text-lg">—</span>
                          <span className="bg-white/5 px-2 py-1.5 rounded-xl border border-white/5">{service.max.toLocaleString()}</span>
                        </div>
                      </td>
                      <td className="px-8 py-7">
                        <span className="bg-slate-900 text-slate-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest group-hover:bg-primary/10 group-hover:text-primary transition-all border border-white/5">
                          SEC-{service.categoryId}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {(filteredServices as any[])?.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-8 py-40 text-center">
                        <div className="max-w-xs mx-auto space-y-6">
                          <div className="bg-white/5 w-24 h-24 rounded-full flex items-center justify-center mx-auto border border-white/5">
                            <Search className="text-slate-800 w-12 h-12" />
                          </div>
                          <div className="space-y-2">
                            <p className="text-slate-400 font-black uppercase tracking-widest text-sm">Search Mismatch</p>
                            <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest leading-loose">The requested service is currently not available in our indexed catalog.</p>
                          </div>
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
