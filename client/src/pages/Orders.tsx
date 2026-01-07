import { AppLayout } from "@/components/layout/AppLayout";
import { useOrders } from "@/hooks/use-smm";
import { Loader2, ExternalLink } from "lucide-react";
import { format } from "date-fns";

function StatusBadge({ status }: { status: string }) {
  const styles = {
    pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/20",
    processing: "bg-blue-500/20 text-blue-500 border-blue-500/20",
    completed: "bg-green-500/20 text-green-500 border-green-500/20",
    canceled: "bg-red-500/20 text-red-500 border-red-500/20",
  };
  
  const activeStyle = styles[status as keyof typeof styles] || styles.pending;

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase tracking-wide ${activeStyle}`}>
      {status}
    </span>
  );
}

export default function Orders() {
  const { data: orders, isLoading } = useOrders();

  // Sort orders by ID descending (newest first)
  const sortedOrders = orders?.slice().sort((a, b) => b.id - a.id);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold font-display text-white mb-2">Order History</h2>
          <p className="text-muted-foreground">Track the status of your recent campaigns.</p>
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
                    <th className="p-4 font-semibold text-white w-20">ID</th>
                    <th className="p-4 font-semibold text-white">Date</th>
                    <th className="p-4 font-semibold text-white w-64">Link</th>
                    <th className="p-4 font-semibold text-white">Service ID</th>
                    <th className="p-4 font-semibold text-white text-right">Charge</th>
                    <th className="p-4 font-semibold text-white text-right">Quantity</th>
                    <th className="p-4 font-semibold text-white text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {sortedOrders?.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-4 font-mono text-muted-foreground">{order.id}</td>
                      <td className="p-4 text-muted-foreground">
                        {order.createdAt ? format(new Date(order.createdAt), "MMM d, HH:mm") : "-"}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 max-w-[250px]">
                          <span className="truncate text-white block">{order.link}</span>
                          <a 
                            href={order.link.startsWith('http') ? order.link : `https://${order.link}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">{order.serviceId}</td>
                      <td className="p-4 text-right font-medium text-white">${order.charge}</td>
                      <td className="p-4 text-right text-muted-foreground">{order.quantity}</td>
                      <td className="p-4 text-center">
                        <StatusBadge status={order.status} />
                      </td>
                    </tr>
                  ))}
                  {sortedOrders?.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-12 text-center text-muted-foreground">
                        No orders placed yet. Start your first campaign!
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
