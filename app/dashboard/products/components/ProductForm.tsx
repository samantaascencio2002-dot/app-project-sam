
"use client";

import React, { useState, FormEvent } from "react";
import { saveProduct, updateProduct } from "@/services/products-service";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Props {
  product?: any;
}

export function ProductForm({ product }: Props) {
  const router = useRouter();

  const isEditing = Boolean(product?.id);

  const [image, setImage] = useState(
    product?.cover || product?.images?.[0] || ""
  );

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const productData = {
      name: String(formData.get("name")).trim(),
      brand: String(formData.get("brand")).trim(),
      description: String(formData.get("description")),
      price: Number(formData.get("price")),
      currency: String(formData.get("currency")),
      stock: Number(formData.get("stock")),
      rating: Number(formData.get("rating")),
      cover: image,
      images: image
        ? [image, ...(product?.images || []).filter(
            (url: string) => url !== image
          )]
        : [],
    };

    try {
      setLoading(true);

      if (isEditing) {
        await updateProduct(product.id, productData);
        alert("Producto actualizado correctamente");
      } else {
        await saveProduct(productData);
        alert("Producto registrado correctamente");
      }

      router.push("/dashboard/products");
      router.refresh();

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Error al guardar el producto"
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full bg-zinc-900 border border-gray-700 rounded-xl p-3 text-white focus:outline-none focus:border-emerald-500";

  return (
    <div className="max-w-2xl mx-auto p-6">

      <Link
        href="/dashboard/products"
        className="text-gray-400 hover:text-white"
      >
        ← Regresar a administración
      </Link>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 mt-6 bg-zinc-950 border border-gray-800 rounded-2xl p-6"
      >

        <h2 className="text-3xl font-bold text-white">
          {isEditing
            ? "Editar producto"
            : "Registrar nuevo producto"}
        </h2>

        <p className="text-gray-400">
          {isEditing
            ? "Modifica la información del producto."
            : "Completa la información del producto."}
        </p>

        <div>
          <label>Nombre del producto</label>
          <input
            type="text"
            name="name"
            defaultValue={product?.name || ""}
            placeholder="Ej. Laptop Lenovo"
            required
            className={inputStyle}
          />
        </div>

        <div>
          <label>Marca</label>
          <input
            type="text"
            name="brand"
            defaultValue={product?.brand || ""}
            placeholder="Ej. Lenovo"
            required
            className={inputStyle}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <label>Precio</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              defaultValue={product?.price ?? ""}
              required
              className={inputStyle}
            />
          </div>

          <div>
            <label>Moneda</label>
            <select
              name="currency"
              defaultValue={product?.currency || "MXN"}
              className={inputStyle}
            >
              <option value="MXN">MXN</option>
              <option value="USD">USD</option>
            </select>
          </div>

          <div>
            <label>Existencias</label>
            <input
              type="number"
              name="stock"
              min="0"
              step="1"
              defaultValue={product?.stock ?? 0}
              required
              className={inputStyle}
            />
          </div>

          <div>
            <label>Calificación</label>
            <input
              type="number"
              name="rating"
              min="0"
              max="5"
              step="0.1"
              defaultValue={product?.rating ?? 0}
              required
              className={inputStyle}
            />
          </div>

        </div>

        <div>
          <label>URL de la imagen</label>
          <input
            type="url"
            name="image"
            placeholder="https://..."
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className={inputStyle}
          />
        </div>

        {image && (
          <div className="bg-white rounded-xl p-4">
            <img
              src={image}
              alt="Vista previa del producto"
              className="w-full h-56 object-contain"
            />
          </div>
        )}

        <div>
          <label>Descripción del producto</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={product?.description || ""}
            placeholder="Escribe las características del producto..."
            required
            className={inputStyle}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-3 rounded-xl disabled:opacity-50"
        >
          {loading
            ? "Guardando..."
            : isEditing
              ? "Actualizar producto"
              : "Guardar producto"}
        </button>

      </form>
    </div>
  );
}
