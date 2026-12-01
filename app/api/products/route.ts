import { NextResponse } from "next/server";
import { getAllProducts, createProduct } from "./dataSource";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get("q");

        const products = await getAllProducts(query);
        return NextResponse.json(products);
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Error al obtener productos";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const created = await createProduct(body);
        return NextResponse.json(created, { status: 201 });
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Error al crear producto";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}