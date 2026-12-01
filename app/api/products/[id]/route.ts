// api/products/:id
import { NextResponse } from "next/server";
import { products, Product } from "../data";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// endpoint para leer producto por ID
export async function GET(
  request: Request,
  { params }: RouteParams
) {
  const { id } = await params;

  if (!id) {
    return Response.json({
      error: true,
      message: "URL incorrecta",
    }, {
      status: 400,
    });
  }

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return Response.json({
      error: true,
      message: "Producto no existe",
    }, {
      status: 404,
    });
  }

  return Response.json(product);
}

// actualizar un producto por id 
// PUT api/products/:id 
export async function PUT(
  request: Request, 
  { params }: RouteParams, 
) {
  // leer el id desde params
  const { id } = await params;

  // buscar su producto por su id
  const product = products.find(p => p.id === Number(id));

  // si no existe, retornar 404 
  if(!product) {
    return Response.json({
      error: true,
      message: "Producto no existe"
    }, {
      status: 404,
    });
  }

  // leer el body 
  const body = await request.json();

  // armar nuevo objeto
  // lo que tiene el existente + lo que se recibio en body 
  const updateProduct: Product = {
    ...product,
    ...body,
    id: Number(id)
  };

  // actualizar el item en el array 
  const pos = products.findIndex((p) => p.id === Number(id));
  products[pos] = updateProduct;

  return Response.json({
    status: "success",
    message: "producto actualizado",
    product: updateProduct,
  });
}

// eliminar un producto por id
// DELETE api/products/:id
export async function DELETE(
  request: Request,
  { params }: RouteParams
) {
  const { id } = await params;

  const pos = products.findIndex((p) => p.id === Number(id));

  if (pos === -1) {
    return Response.json({
      error: true,
      message: "Producto no existe",
    }, {
      status: 404,
    });
  }

  const borrado = products.splice(pos, 1)[0];

  return Response.json({
    status: "success",
    message: "producto eliminado",
    product: borrado,
  });
}