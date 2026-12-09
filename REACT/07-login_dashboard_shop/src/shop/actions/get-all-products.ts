
import type { Product } from "../../share/interfaces/Products";

export const getAllProducts = async (): Promise<Product[]> => {
    const data: Product[] = (await import("../../../mockups/products")).products;
    return data;
};