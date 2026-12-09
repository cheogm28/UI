
import type { Product } from "../../share/interfaces/Products";

export const getProducts = async (filter?:string): Promise<Product[]> => {
    const data: Product[] = (await import("../../../mockups/products")).products;
    return filter ? data.filter(product => filter==='all' || product.tag === filter) : data;
};