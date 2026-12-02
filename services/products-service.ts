const API_BASE_URL = "/api/products";

// 1. Obtener todos los productos (Endpoint: api/products)
export async function getProducts() {
  const res = await fetch(API_BASE_URL, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("No se pudieron cargar los productos");
  }
  return res.json();
}

// 2. Obtener un producto por ID (Endpoint: api/products/:id)
export async function getProductById(id: string) {
  const res = await fetch(`${API_BASE_URL}/${id}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("El producto no existe");
  }
  return res.json();
}

// 3. Buscar productos por criterio (Endpoint: api/products/search/:query)
export async function searchProducts(query: string) {
  const res = await fetch(`${API_BASE_URL}/search/${query}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Error al realizar la búsqueda");
  }
  return res.json();
}

// 4. Guardar un nuevo producto (Endpoint: POST /api/products)
export async function saveProduct(productData: any) {
  const res = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
    cache: "no-store",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "No se pudo guardar el producto");
  }

  return res.json();
}
// 5. Actualizar un producto por ID
export async function updateProduct(
  id: string | number,
  productData: any
) {
  const res = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
    cache: "no-store",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));

    throw new Error(
      errorData.message ||
      errorData.error ||
      "No se pudo actualizar el producto"
    );
  }

  return res.json();
}
// 6. Eliminar un producto por ID
export async function deleteProduct(id: string | number) {
  const res = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("No se pudo eliminar el producto");
  }

  return res.json();
}
