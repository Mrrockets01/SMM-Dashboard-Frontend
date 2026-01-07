import { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCategories, useServices, useCreateOrder } from "@/hooks/use-smm";
import { AppLayout } from "@/components/layout/AppLayout";
import { Loader2, Zap, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { api } from "@shared/routes";

// Define the form schema locally based on the route input
// We coerce numbers because HTML inputs return strings
const formSchema = z.object({
  serviceId: z.coerce.number().min(1, "Please select a service"),
  link: z.string().url("Please enter a valid URL"),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
});

type FormValues = z.infer<typeof formSchema>;

export default function NewOrder() {
  const { toast } = useToast();
  const { data: categories, isLoading: isCatsLoading } = useCategories();
  const { data: services, isLoading: isServicesLoading } = useServices();
  const { mutate: createOrder, isPending: isOrdering } = useCreateOrder();

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      link: "",
      quantity: 100,
    },
  });

  // Derived state
  const availableServices = useMemo(() => {
    if (!services || !selectedCategoryId) return [];
    return services.filter((s) => s.categoryId === selectedCategoryId);
  }, [services, selectedCategoryId]);

  const selectedServiceId = form.watch("serviceId");
  const quantity = form.watch("quantity");
  
  const selectedService = useMemo(() => {
    return services?.find((s) => s.id === selectedServiceId);
  }, [services, selectedServiceId]);

  // Calculations
  const totalCharge = useMemo(() => {
    if (!selectedService || !quantity) return 0;
    const rate = Number(selectedService.rate);
    return (quantity * rate) / 1000;
  }, [selectedService, quantity]);

  // Set default category when loaded
  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategoryId) {
      setSelectedCategoryId(categories[0].id);
    }
  }, [categories, selectedCategoryId]);

  const onSubmit = (data: FormValues) => {
    // Basic frontend validation for min/max
    if (selectedService) {
      if (data.quantity < selectedService.min) {
        toast({
          title: "Quantity too low",
          description: `Minimum quantity is ${selectedService.min}`,
          variant: "destructive",
        });
        return;
      }
      if (data.quantity > selectedService.max) {
        toast({
          title: "Quantity too high",
          description: `Maximum quantity is ${selectedService.max}`,
          variant: "destructive",
        });
        return;
      }
    }

    createOrder(
      {
        serviceId: data.serviceId,
        link: data.link,
        quantity: data.quantity,
        // We calculate charge on backend usually, but schema implies we might send it?
        // Wait, schema says `orders` table has charge, but `insertOrderSchema` OMITs charge.
        // So backend calculates it. Good.
        // Wait, I checked schema again: `insertOrderSchema` omits `charge`. 
        // Correct.
        // But types in schema.ts export `InsertOrder` which is inferred from `insertOrderSchema`.
        // The API `input` is `insertOrderSchema.extend(...)`.
        // So we just send serviceId, link, quantity, userId.
        // Wait, userId is handled by session/backend usually?
        // The schema has `userId: integer("user_id").notNull()`.
        // The `insertOrderSchema` omits `id`, `createdAt`, `status`, `charge`.
        // It DOES NOT omit `userId`. 
        // Backend SHOULD inject userId from session. 
        // For this demo, I will hardcode userId: 1 since there is no auth logic in the prompt's `server/routes.ts` snippet.
        // In a real app, `req.user.id` would be used.
        userId: 1, 
      },
      {
        onSuccess: () => {
          toast({
            title: "Order Placed!",
            description: `Your order for ${data.quantity} items has been received.`,
            className: "bg-green-600 border-none text-white",
          });
          form.reset({
            link: "",
            quantity: 100, // Reset to a sensible default
            serviceId: selectedServiceId // Keep service selected
          });
        },
        onError: (err) => {
          toast({
            title: "Order Failed",
            description: err.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  if (isCatsLoading || isServicesLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-display">New Order</h1>
          <p className="text-muted-foreground font-medium">Choose a service and start growing your reach</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN - FORM */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel rounded-3xl p-6 md:p-10 space-y-10 border border-white/5 shadow-2xl">
              {/* Category Selection */}
              <div className="space-y-4">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">1. Select Category</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories?.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategoryId(cat.id);
                        form.setValue("serviceId", 0); // Reset service
                      }}
                      className={`
                        px-6 py-4 rounded-2xl text-sm font-bold text-left transition-all duration-300 border-2
                        ${
                          selectedCategoryId === cat.id
                            ? "bg-primary/20 border-primary text-primary shadow-[0_0_25px_rgba(124,58,237,0.3)] scale-[1.02]"
                            : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                        }
                      `}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Service Selection */}
                <div className="space-y-4">
                  <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">2. Choose Service</label>
                  <div className="relative group">
                    <select
                      {...form.register("serviceId")}
                      className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none cursor-pointer hover:bg-white/10"
                    >
                      <option value={0} disabled className="bg-slate-900">Select a service...</option>
                      {availableServices.map((service) => (
                        <option key={service.id} value={service.id} className="bg-slate-900">
                          {service.name} — ${service.rate}/1k
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                  {form.formState.errors.serviceId && (
                    <p className="text-red-400 text-xs font-bold flex items-center gap-2 px-1">
                      <AlertCircle className="w-4 h-4" />
                      {form.formState.errors.serviceId.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Link Input */}
                  <div className="space-y-4">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">3. Target Link</label>
                    <input
                      {...form.register("link")}
                      placeholder="https://..."
                      className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold placeholder:text-white/20 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all hover:bg-white/10"
                    />
                    {form.formState.errors.link && (
                      <p className="text-red-400 text-xs font-bold flex items-center gap-2 px-1">
                        <AlertCircle className="w-4 h-4" />
                        {form.formState.errors.link.message}
                      </p>
                    )}
                  </div>

                  {/* Quantity Input */}
                  <div className="space-y-4">
                    <label className="text-sm font-black text-slate-400 uppercase tracking-widest px-1">4. Quantity</label>
                    <div className="relative">
                      <input
                        type="number"
                        {...form.register("quantity")}
                        className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-5 py-4 text-white font-bold placeholder:text-white/20 focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all hover:bg-white/10"
                      />
                      {selectedService && (
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black uppercase text-slate-500 bg-white/5 px-2 py-1 rounded-lg">
                          {selectedService.min} - {selectedService.max}
                        </div>
                      )}
                    </div>
                    {form.formState.errors.quantity && (
                      <p className="text-red-400 text-xs font-bold flex items-center gap-2 px-1">
                        <AlertCircle className="w-4 h-4" />
                        {form.formState.errors.quantity.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isOrdering || !selectedService}
                  className="
                    w-full py-5 rounded-3xl font-black text-xl mt-4
                    bg-gradient-to-r from-primary to-purple-600
                    text-white shadow-2xl shadow-primary/40
                    hover:shadow-primary/60 hover:-translate-y-1
                    active:translate-y-0 active:scale-[0.98]
                    disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none
                    transition-all duration-300 ease-out flex items-center justify-center gap-3
                  "
                >
                  {isOrdering ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-6 h-6 fill-current" />
                      Boost Now
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN - ORDER SUMMARY */}
          <div className="lg:col-span-1">
            <div className="glass-panel rounded-3xl p-8 sticky top-24 border border-white/5 shadow-2xl space-y-8">
              <h3 className="text-2xl font-black font-display text-white">Summary</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <span className="text-slate-400 font-bold text-sm">Service</span>
                  <span className="text-right font-black text-sm max-w-[140px] truncate text-white uppercase tracking-tight">
                    {selectedService ? selectedService.name : "None"}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold text-sm">Rate</span>
                  <span className="font-black text-white text-sm">
                    ${selectedService ? selectedService.rate : "0.00"}/1k
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold text-sm">Quantity</span>
                  <span className="font-black text-white text-sm">{(quantity || 0).toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-primary/20 rounded-2xl p-6 border-2 border-primary/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black uppercase tracking-widest text-primary-foreground opacity-70">Total Charge</span>
                </div>
                <div className="text-4xl font-black text-primary font-display tracking-tighter">
                  ${totalCharge.toFixed(2)}
                </div>
              </div>

              {selectedService && (
                <div className="bg-white/5 p-4 rounded-2xl flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <p className="text-xs font-medium text-slate-400 leading-relaxed">
                    Orders for <span className="text-white">{selectedService.name}</span> usually start within <span className="text-white font-bold">15 minutes</span>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
