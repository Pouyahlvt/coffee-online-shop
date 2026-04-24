import { ProductsPage } from "../../helper/ProductPage";

const random = (a) => {
  return `${Math.floor(Math.random() * a)}`;
};

export const Products = () => {
  const fakeProducts = Array.from({ length: 55 }, (_, i) => ({
    id: i + 1,
    name: `coffee ${i + 1}`,
    desc: "This for seeing the app is working or not and seeing how page is look like .",
    image: "/image Slider/image-coffe-5.jpg",
    price : `${random(120)}.00 $`
  }));
return(
  <div className="mt-0">
  {<ProductsPage fakeProducts={fakeProducts} header="Top Sells"/>}
  </div>
)
}