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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN - FORM */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-3xl font-bold font-display text-white mb-2">New Order</h2>
            <p className="text-muted-foreground">Select a service and place your order instantly.</p>
          </div>

          <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-8">
            {/* Category Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-300">Category</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {categories?.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategoryId(cat.id);
                      form.setValue("serviceId", 0); // Reset service
                    }}
                    className={`
                      px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-200 border
                      ${
                        selectedCategoryId === cat.id
                          ? "bg-primary/20 border-primary text-primary shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                          : "bg-secondary/30 border-white/5 text-muted-foreground hover:bg-secondary/50 hover:text-white"
                      }
                    `}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Service Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">Service</label>
                <select
                  {...form.register("serviceId")}
                  className="w-full bg-secondary/30 border border-white/10 rounded-xl px-4 py-3.5 text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all appearance-none"
                >
                  <option value={0} disabled>Select a service...</option>
                  {availableServices.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.id} - {service.name} - ${service.rate}/1k
                    </option>
                  ))}
                </select>
                {form.formState.errors.serviceId && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {form.formState.errors.serviceId.message}
                  </p>
                )}
              </div>

              {/* Link Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">Link</label>
                <input
                  {...form.register("link")}
                  placeholder="https://instagram.com/p/..."
                  className="w-full bg-secondary/30 border border-white/10 rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all input-glow"
                />
                {form.formState.errors.link && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {form.formState.errors.link.message}
                  </p>
                )}
              </div>

              {/* Quantity Input */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">Quantity</label>
                <div className="relative">
                  <input
                    type="number"
                    {...form.register("quantity")}
                    className="w-full bg-secondary/30 border border-white/10 rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all input-glow"
                  />
                  {selectedService && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      Min: {selectedService.min} / Max: {selectedService.max}
                    </div>
                  )}
                </div>
                {form.formState.errors.quantity && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {form.formState.errors.quantity.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isOrdering || !selectedService}
                className="
                  w-full py-4 rounded-xl font-bold text-lg mt-4
                  bg-gradient-to-r from-primary to-purple-600
                  text-white shadow-lg shadow-primary/25
                  hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5
                  active:translate-y-0 active:scale-[0.99]
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                  transition-all duration-200 ease-out flex items-center justify-center gap-2
                "
              >
                {isOrdering ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Place Order
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN - ORDER SUMMARY */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel rounded-2xl p-6 sticky top-24">
            <h3 className="text-xl font-bold font-display text-white mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-start pb-4 border-b border-white/5">
                <span className="text-muted-foreground">Service</span>
                <span className="text-right font-medium text-sm max-w-[150px] truncate text-white">
                  {selectedService ? selectedService.name : "No service selected"}
                </span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <span className="text-muted-foreground">Price per 1k</span>
                <span className="font-medium text-white">
                  ${selectedService ? selectedService.rate : "0.00"}
                </span>
              </div>

              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-medium text-white">{quantity || 0}</span>
              </div>
            </div>

            <div className="bg-primary/10 rounded-xl p-4 border border-primary/20">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-primary-foreground">Total Charge</span>
              </div>
              <div className="text-3xl font-bold text-primary font-display">
                ${totalCharge.toFixed(2)}
              </div>
            </div>

            {selectedService && (
              <div className="mt-6 text-xs text-muted-foreground bg-secondary/50 p-3 rounded-lg flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <p>
                  You are ordering <span className="text-white">{selectedService.name}</span>. 
                  Average completion time is <span className="text-white">5 minutes</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
