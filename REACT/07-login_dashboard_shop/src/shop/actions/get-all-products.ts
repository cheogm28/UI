
import type { Product } from "../../share/interfaces/Products";

export const getProducts = async (searchInput?: string, filter?: string, minPrice?: number , maxPrice?: number): Promise<Product[]> => {
    const data: Product[] = (await import("../../../mockups/products")).products;
    const nameFilter = searchInput ?? '';

    const byTag =  filter ? data.filter((product) => filter === 'all' || product.tag === filter) : data;
    const byName = searchInput ? byTag.filter((product)=>product.name.toUpperCase().includes(nameFilter.toUpperCase())) : byTag;
    const byMinPrice = minPrice && minPrice >= 0 ? byName.filter((product) => product.price >= minPrice) : byName;
    const byMaxPrice = maxPrice  && maxPrice >= 0 ? byMinPrice.filter((product) => product.price <= maxPrice) : byMinPrice;

    return byMaxPrice;
};