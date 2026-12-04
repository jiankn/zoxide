import { getCloudflareContext } from '@opennextjs/cloudflare';
import { KIT_BUNDLE_BYTES, KIT_BUNDLE_FILENAME, KIT_BUNDLE_SHA256 } from './bundle-manifest.generated';

interface ReleaseObject {
  size: number;
  arrayBuffer(): Promise<ArrayBuffer>;
}

interface ReleaseBucket {
  get(key: string): Promise<ReleaseObject | null>;
}

export async function readKitArchive(): Promise<ArrayBuffer> {
  const { env } = await getCloudflareContext({ async: true });
  const bucket = (env as { KIT_RELEASES?: ReleaseBucket }).KIT_RELEASES;
  const object = await bucket?.get(KIT_BUNDLE_FILENAME);
  if (!object || object.size !== KIT_BUNDLE_BYTES) throw new Error('Missing kit release or unexpected size');

  const bytes = await object.arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  const hex = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
  if (hex !== KIT_BUNDLE_SHA256) throw new Error('Unexpected kit release checksum');
  return bytes;
}
