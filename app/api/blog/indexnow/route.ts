import { NextRequest } from 'next/server';

// IndexNow API for Bing and Yandex
export async function POST(request: NextRequest) {
  try {
    const { urls } = await request.json();

    if (!urls || !Array.isArray(urls)) {
      return Response.json({ error: 'URLs array required' }, { status: 400 });
    }

    const indexNowKey = process.env.INDEXNOW_KEY || '0123456789abcdef0123456789abcdef';
    const host = 'hasibventure.com';

    // Notify Bing
    const bingResponse = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        host,
        key: indexNowKey,
        keyLocation: `https://${host}/${indexNowKey}.txt`,
        urlList: urls
      })
    });

    return Response.json({
      bing: {
        status: bingResponse.status,
        ok: bingResponse.ok
      }
    });
  } catch (error: any) {
    console.error('IndexNow error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
