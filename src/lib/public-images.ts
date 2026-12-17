import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function hasPublicImage(name: string) {
  return existsSync(join(process.cwd(), 'public', 'images', name));
}
