
import { getProductByid } from "@/app/api/products/dataSource";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;

  const productId = Number(id);

  if (!Number.isSafeInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await getProductByid(productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">
        {product.name}
      </h1>

      <p className="text-gray-600 my-4">
        {product.description}
      </p>

      <div className="text-2xl font-bold text-emerald-600">
        ${product.price} {product.currency}
      </div>
    </div>
  );
}
