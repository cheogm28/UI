import { ProductCard } from "./ProductCard";
import Pagination from "./PaginationNav";
import { useProducts } from "../hooks/useProducts.hook";


type ViewMode = "grid" | "list"

export const VIEW_MODES: readonly ViewMode[] = ["grid", "list"] as const;


export const ProductsGrid = () => {

  const {products, view} = useProducts();
  
  if (products === undefined || products?.length === 0) {
    return <><div className="flex flex-col justify-center text-center"> Empty Shelf </div> </>
  }
 
  

  return <div className="flex flex-col ">
    <div className={view === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3" : "space-y-4"}>
      {
        products?.map((product) => <ProductCard key={product.id} product={product} view={view} onAdd={() => { }} />)
      }
    </div>
    <Pagination></Pagination>

  </div>
}
