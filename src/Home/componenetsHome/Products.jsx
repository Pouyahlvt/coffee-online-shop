import { ProductsPage } from "../../helper/ProductPage";
import { fakeProducts } from "../../Data/data";

export const Products = () => {
  
return(
  <div className="mt-0">
  {<ProductsPage fakeProducts={fakeProducts} header="Top Sells"/>}
  </div>
)
}