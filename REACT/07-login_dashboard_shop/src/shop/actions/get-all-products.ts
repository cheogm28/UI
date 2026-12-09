
import type { Product } from "../../share/interfaces/Products";

export const getProducts = async (searchInput?: string, filter?: string): Promise<Product[]> => {
    const data: Product[] = (await import("../../../mockups/products")).products;
    const nameFilter = searchInput ?? '';

    const byTag =  filter ? data.filter((product) => filter === 'all' || product.tag === filter) : data;
    const byName = searchInput ? byTag.filter((product)=>product.name.includes(nameFilter)) : byTag;
    alert(searchInput)

    return byName;
};