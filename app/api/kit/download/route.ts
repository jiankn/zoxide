import { NextRequest, NextResponse } from 'next/server';
import { verifyStripeCheckoutSession } from '@/lib/kit/stripe';
import {
  KIT_BUNDLE_BASE64,
  KIT_BUNDLE_FILENAME,
  KIT_BUNDLE_SHA256,
} from '@/lib/kit/bundle-data.generated';

export const dynamic = 'force-dynamic';

function decodeBase64ToBytes(base64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(base64, 'base64'));
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('session_id');
  const verification = await verifyStripeCheckoutSession(sessionId);

  if (!verification.ok) {
    const status =
      verification.reason === 'missing_session' || verification.reason === 'invalid_format'
        ? 400
        : verification.reason === 'not_paid' || verification.reason === 'wrong_product'
          ? 403
          : verification.reason === 'not_configured'
            ? 503
            : 502;

    return NextResponse.json(
      { error: verification.reason, message: verification.message },
      { status, headers: { 'Cache-Control': 'no-store, private' } },
    );
  }

  const zipBytes = decodeBase64ToBytes(KIT_BUNDLE_BASE64);
  const arrayBuffer = zipBytes.buffer.slice(
    zipBytes.byteOffset,
    zipBytes.byteOffset + zipBytes.byteLength,
  ) as ArrayBuffer;

  return new NextResponse(arrayBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${KIT_BUNDLE_FILENAME}"`,
      'Content-Length': String(zipBytes.byteLength),
      'Cache-Control': 'no-store, private',
      'X-Content-Type-Options': 'nosniff',
      'X-Kit-SHA256': KIT_BUNDLE_SHA256,
    },
  });
}
