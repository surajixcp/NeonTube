import { NextResponse } from 'next/server';

const BASE_URL = 'https://youtube138.p.rapidapi.com';

const getHeaders = () => {
  const key = process.env.RAPID_API_KEY || process.env.REACT_APP_RAPID_API_KEY;

  if (!key) return null;

  return {
    'X-RapidAPI-Key': key,
    'X-RapidAPI-Host': 'youtube138.p.rapidapi.com',
  };
};

const handler = async (request, { params }) => {
  const headers = getHeaders();

  if (!headers) {
    return NextResponse.json(
      { error: 'Missing RAPID_API_KEY. Add it to your .env file.' },
      { status: 500 },
    );
  }

  const path = Array.isArray(params.path) ? params.path.join('/') : params.path;
  const search = request.nextUrl.search;
  const url = `${BASE_URL}/${path}${search}`;

  try {
    let res;

    if (request.method === 'POST') {
      const body = await request.text();
      res = await fetch(url, {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body,
        cache: 'no-store',
      });
    } else {
      res = await fetch(url, { headers, cache: 'no-store' });
    }

    const text = await res.text();
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text || 'Unexpected response from API.' };
    }

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message || data?.error || 'API request failed.' },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to reach YouTube API.' },
      { status: 502 },
    );
  }
};

export async function GET(request, context) {
  return handler(request, context);
}

export async function POST(request, context) {
  return handler(request, context);
}
