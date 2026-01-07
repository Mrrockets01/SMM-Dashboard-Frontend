import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api as apiRoutes } from "@shared/routes";
import { 
  getDashboardData, 
  getCategories, 
  getServices, 
  getOrders, 
  createOrder as createOrderApi,
  addFunds
} from "../services/api";

export function useUser() {
  return useQuery({
    queryKey: ['dashboard-data'],
    queryFn: getDashboardData,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: [apiRoutes.categories.list.path],
    queryFn: getCategories,
  });
}

export function useServices() {
  return useQuery({
    queryKey: [apiRoutes.services.list.path],
    queryFn: getServices,
  });
}

export function useOrders() {
  return useQuery({
    queryKey: [apiRoutes.orders.list.path],
    queryFn: getOrders,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createOrderApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiRoutes.orders.list.path] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-data'] });
    },
  });
}

export function useAddFunds() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addFunds,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard-data'] });
    },
  });
}
