import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
    const dummyOrder = {
        id: 'order_123',
        customer: 'John Doe',
        items: [
            { productId: 'prod_1', name: 'Product 1', quantity: 2, price: 10 },
            { productId: 'prod_2', name: 'Product 2', quantity: 1, price: 20 },
        ],
        total: 40,
        status: 'pending',
        createdAt: new Date().toISOString(),
    };

    return NextResponse.json(dummyOrder);
}