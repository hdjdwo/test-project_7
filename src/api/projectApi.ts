import type { IProduct } from "../types";

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const fetchGetProducts = async (): Promise<IProduct[]> => {
  await delay(2000);
  const res = await fetch('https://fakestoreapi.com/products', {
    method: 'GET'
  });
  if (!res.ok) {
    throw new Error('Failed load')
  }



  return res.json()
}

export const fetchGetProductById = async (id: string): Promise<IProduct> => {
  await delay(1000);
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);

  if (!res.ok) {
    throw new Error('Товар не найден');
  }
  return res.json();
};