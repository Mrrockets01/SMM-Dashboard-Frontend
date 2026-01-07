import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import NewOrder from "@/pages/NewOrder";
import Services from "@/pages/Services";
import Orders from "@/pages/Orders";
import AddFunds from "@/pages/AddFunds";

function Router() {
  return (
    <Switch>
      <Route path="/" component={NewOrder} />
      <Route path="/services" component={Services} />
      <Route path="/orders" component={Orders} />
      <Route path="/add-funds" component={AddFunds} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
