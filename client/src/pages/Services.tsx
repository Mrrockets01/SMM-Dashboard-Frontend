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
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display text-white mb-2">Services List</h2>
            <p className="text-muted-foreground">Browse our full catalog of competitive services.</p>
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search ID or Name..."
              className="w-full bg-card border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
            />
          </div>
        </div>

        {isLoading ? (
           <div className="flex items-center justify-center h-64">
             <Loader2 className="w-10 h-10 text-primary animate-spin" />
           </div>
        ) : (
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-4 font-semibold text-white w-16">ID</th>
                    <th className="p-4 font-semibold text-white">Service Name</th>
                    <th className="p-4 font-semibold text-white">Rate / 1k</th>
                    <th className="p-4 font-semibold text-white">Min / Max</th>
                    <th className="p-4 font-semibold text-white">Category ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredServices?.map((service) => (
                    <tr key={service.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-mono text-muted-foreground">{service.id}</td>
                      <td className="p-4 font-medium text-white">{service.name}</td>
                      <td className="p-4">
                        <span className="bg-primary/20 text-primary px-2 py-1 rounded-md font-bold">
                          ${service.rate}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {service.min} - {service.max}
                      </td>
                      <td className="p-4 text-muted-foreground">{service.categoryId}</td>
                    </tr>
                  ))}
                  {filteredServices?.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-muted-foreground">
                        No services found matching your search.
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
