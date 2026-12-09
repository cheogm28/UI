import { ProductCard } from "./ProductCard";
import Pagination from "./PaginationNav";
import type { Product } from "../interfaces/Products";


type ViewMode = "grid" | "list"

interface Props {
  products: Product[] | undefined,
  view: ViewMode
}

export const VIEW_MODES: readonly ViewMode[] = ["grid", "list"] as const;


export const ProductsGrid = ({ products, view }: Props) => {

  if (products === undefined || products?.length === 0) {
    return <><div className="flex flex-col justify-center text-center"> Empty Shelf </div> </>
  }
 
  if (!VIEW_MODES.includes(view)){
    view = 'grid'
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
