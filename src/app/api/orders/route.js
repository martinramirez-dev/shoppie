import { NextResponse } from "next/server";

const orders = [];

export async function POST(request) {
    const body = await request.json();
    const { cart } = body;
    orders.push(cart);
    console.log('Your order is comming! ', orders);
    return NextResponse.json({ order: cart }, { status: 201 });
}