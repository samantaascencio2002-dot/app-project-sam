
import { getProductByid } from "@/app/api/products/dataSource";
import { notFound } from "next/navigation";
import Link from "next/link";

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
    <div className="max-w-6xl mx-auto p-6">

      {/* Regresar al catálogo */}
      <Link
        href="/"
        className="inline-block mb-8 text-gray-400 hover:text-white"
      >
        ← Regresar al catálogo
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Imagen del producto */}
        <div className="bg-white rounded-2xl p-6">
          <img
            src={
              product.cover ||
              product.images?.[0] ||
              "/placeholder.png"
            }
            alt={product.name}
            className="w-full aspect-square object-contain rounded-xl"
          />
        </div>

        {/* Información del producto */}
        <div className="flex flex-col justify-center">

          <p className="text-gray-400 uppercase tracking-widest mb-3">
            {product.brand}
          </p>

          <h1 className="text-3xl font-bold text-white mb-4">
            {product.name}
          </h1>

          {/* Calificación */}
          <p className="text-yellow-400 text-lg mb-4">
            ★ {product.rating} / 5
          </p>

          {/* Precio */}
          <p className="text-4xl font-bold text-emerald-400 mb-6">
            ${product.price.toLocaleString("es-MX", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} {product.currency}
          </p>

          <hr className="border-gray-700 mb-6" />

          {/* Descripción */}
          <h2 className="text-xl font-semibold text-white mb-3">
            Descripción del producto
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Existencias */}
          <div className="bg-zinc-900 border border-gray-700 rounded-xl p-4">
            <p className="text-gray-300">
              Disponibilidad
            </p>

            <p className="text-emerald-400 font-semibold mt-2">
              {product.stock > 0
                ? `${product.stock} unidades disponibles`
                : "Producto agotado"}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
