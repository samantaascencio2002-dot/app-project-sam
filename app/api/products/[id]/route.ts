
import { NextResponse } from "next/server";
import { getProductByid } from "../dataSource";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// GET: Obtener un producto por ID
export async function GET(
  request: Request,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const productId = Number(id);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: true, message: "ID incorrecto" },
        { status: 400 }
      );
    }

    const product = await getProductByid(productId);

    if (!product) {
      return NextResponse.json(
        { error: true, message: "Producto no existe" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);

  } catch (error) {
    console.error("Error al obtener producto:", error);

    return NextResponse.json(
      { error: true, message: "Error al obtener producto" },
      { status: 500 }
    );
  }
}

// PUT: Actualización pendiente de autorización
export async function PUT() {
  return NextResponse.json(
    {
      error: true,
      message: "Actualización no autorizada"
    },
    { status: 403 }
  );
}

// DELETE: Eliminación pendiente de autorización
export async function DELETE() {
  return NextResponse.json(
    {
      error: true,
      message: "Eliminación no autorizada"
    },
    { status: 403 }
  );
}
