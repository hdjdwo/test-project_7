import { useQuery } from "@tanstack/react-query"
import type { IProduct } from "../types"
import { fetchGetProductById, fetchGetProducts } from "../api/projectApi"



export const useProducts = () => {
  return useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: fetchGetProducts,
    staleTime: 1000 * 60 * 120
  })
}

export const useProduct = (id: string) => {
  return useQuery<IProduct>({
    queryKey: ['product', id], // Ключ уникален для каждого ID
    queryFn: () => fetchGetProductById(id),
    staleTime: 1000 * 60 * 120, // Кэшируем на час
    enabled: !!id, // Запрос не уйдет, если id пустой
  });
};