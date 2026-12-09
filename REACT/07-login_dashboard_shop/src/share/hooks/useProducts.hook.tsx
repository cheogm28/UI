// custom hook

import { getProducts } from "@/shop/actions/get-all-products";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { VIEW_MODES } from "../components/ProductsGrid";

export const useProducts = () => {
     const [params, _] = useSearchParams();
  
    let view = params.get('view') as 'grid' | 'list' ?? 'grid';
    const filter = params.get('page')??'all'

  
    const response = useQuery({
      queryKey: ['products', {filter}],
      queryFn: (() => getProducts(filter)),
      staleTime: 1000*60*5
    })

    if (!VIEW_MODES.includes(view)){
      view = 'grid'
    }

    const products = response.data;

    return {
        // values
        products,
        view
    }
}