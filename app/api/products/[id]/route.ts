
import { NextResponse } from "next/server";
import {
  getProductByid,
  updateProduct,
  deleteProduct,
} from "../dataSource";
import { createClient } from "@/utils/supabase/server";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

// GET: Consultar producto
export async function GET(
  request: Request,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const productId = Number(id);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID incorrecto" },
        { status: 400 }
      );
    }

    const product = await getProductByid(productId);

    if (!product) {
      return NextResponse.json(
        { error: "Producto no existe" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);

  } catch (error) {
    return NextResponse.json(
      { error: "Error al obtener producto" },
      { status: 500 }
    );
  }
}

// PUT: Actualizar producto
export async function PUT(
  request: Request,
  { params }: RouteParams
) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } =
      await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Debes iniciar sesión" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const productId = Number(id);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID incorrecto" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const updated = await updateProduct(productId, {
      name: body.name,
      brand: body.brand,
      description: body.description,
      price: body.price,
      currency: body.currency,
      stock: body.stock,
      rating: body.rating,
      cover: body.cover,
      images: body.images,
    });

    return NextResponse.json(updated);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Error al actualizar producto" },
      { status: 500 }
    );
  }
}

// DELETE: Eliminar producto
export async function DELETE(
  request: Request,
  { params }: RouteParams
) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } =
      await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Debes iniciar sesión" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const productId = Number(id);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID incorrecto" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("Products")
      .delete()
      .eq("id", productId)
      .select("id")
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      return NextResponse.json(
        { error: "Producto inexistente o sin permiso para eliminar" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Producto eliminado correctamente",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Error al eliminar producto" },
      { status: 500 }
    );
  }
}
