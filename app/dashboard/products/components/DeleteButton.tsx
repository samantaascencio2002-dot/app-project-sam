"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteProduct } from "@/services/products-service";

export function DeleteButton({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este producto?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      await deleteProduct(id);

      alert("Producto eliminado correctamente");

      router.refresh();

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Error al eliminar el producto"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-red-500 hover:underline disabled:opacity-50"
    >
      {loading ? "Eliminando..." : "Eliminar"}
    </button>
  );
}
