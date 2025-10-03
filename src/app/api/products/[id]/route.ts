import { NextRequest, NextResponse } from 'next/server';

//zod validation
interface props {
    params: {
        id: string
    }
}

export async function GET(
    req: NextRequest,
    { params }: props
) {
    const { id } = params;
    return NextResponse.json({ id });
}