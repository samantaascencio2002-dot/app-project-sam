import { Product } from "../../../api/products/data";
import { ProductForm } from "../components/ProductForm";

export default function NewProduct() {
  // datos de inicio para el nuevo producto
  const product: Product = {
    id: 0,
    name: "",
    description: "",
    brand: "",
    cover: "",
    rating: 0,
    images: [],
    price: 0,
    currency: "MXN",
    stock: 0,
  };

  return (
    <ProductForm
      product={product}
    />
  );
}