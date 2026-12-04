import { NextRequest, NextResponse } from 'next/server';
import { verifyStripeCheckoutSession } from '@/lib/kit/stripe';
import { readKitArchive } from '@/lib/kit/archive';
import {
  KIT_BUNDLE_BYTES,
  KIT_BUNDLE_FILENAME,
  KIT_BUNDLE_SHA256,
} from '@/lib/kit/bundle-manifest.generated';

export const dynamic = 'force-dynamic';

const privateHeaders = {
  'Cache-Control': 'no-store, private',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
};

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
      { status, headers: privateHeaders },
    );
  }

  let archive: ArrayBuffer;
  try {
    archive = await readKitArchive();
  } catch {
    console.error(JSON.stringify({ event: 'kit_archive_unavailable' }));
    return NextResponse.json(
      { error: 'archive_unavailable', message: 'The download is temporarily unavailable. Please try again or contact support with your receipt.' },
      { status: 503, headers: privateHeaders },
    );
  }

  console.info(JSON.stringify({ event: 'kit_zip_served', version: KIT_BUNDLE_FILENAME }));
  return new NextResponse(archive, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${KIT_BUNDLE_FILENAME}"`,
      'Content-Length': String(KIT_BUNDLE_BYTES),
      ...privateHeaders,
      'X-Content-Type-Options': 'nosniff',
      'X-Kit-SHA256': KIT_BUNDLE_SHA256,
    },
  });
}
