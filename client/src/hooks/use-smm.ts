import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertOrder } from "@shared/routes";
import { 
  getDashboardData, 
  getCategories, 
  getServices, 
  getOrders, 
  createOrder as createOrderApi,
  addFunds
} from "../services/api";

// User Hook (Dashboard Data)
export function useUser() {
  return useQuery({
    queryKey: ['dashboard-data'],
    queryFn: getDashboardData,
  });
}

// Categories Hook
export function useCategories() {
  return useQuery({
    queryKey: [api.categories.list.path],
    queryFn: getCategories,
  });
}

// Services Hook
export function useServices() {
  return useQuery({
    queryKey: [api.services.list.path],
    queryFn: getServices,
  });
}

// Orders Hook
export function useOrders() {
  return useQuery({
    queryKey: [api.orders.list.path],
    queryFn: getOrders,
  });
}

// Create Order Mutation
export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createOrderApi,
    onSuccess: () => {
      // Invalidate orders list AND user balance
      queryClient.invalidateQueries({ queryKey: [api.orders.list.path] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-data'] });
    },
  });
}

// Add Funds Mutation
export function useAddFunds() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addFunds,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard-data'] });
    },
  });
}
