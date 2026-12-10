import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const fileId = searchParams.get('id');

    if (!fileId) {
        return new NextResponse('Missing file ID', { status: 400 });
    }

    // Subdomain chuẩn của Google Drive CDN là https://googleusercontent.com
    const cdnUrl = `https://googleusercontent.com{fileId}=w1200`;
    const fallbackUrl = `https://google.com{fileId}`;

    try {
        let response = await fetch(cdnUrl);

        // Nếu link CDN lỗi thì tự động thử sang link uc?export=view
        if (!response.ok) {
            response = await fetch(fallbackUrl);
        }

        if (!response.ok) {
            return new NextResponse('Failed to fetch image', { status: response.status });
        }

        const arrayBuffer = await response.arrayBuffer();
        const contentType = response.headers.get('content-type') || 'image/jpeg';

        return new NextResponse(arrayBuffer, {
            headers: {
                'Content-Type': contentType,
                'Content-Length': arrayBuffer.byteLength.toString(),
                'Cache-Control': 'public, max-age=86400, s-maxage=86400',
            },
        });
    } catch (error) {
        return new NextResponse('Error loading image', { status: 500 });
    }
}
