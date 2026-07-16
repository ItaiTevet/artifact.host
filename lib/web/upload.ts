import { MAX_BYTES } from '@/lib/artifacts/validate';

export type UploadFileMeta = { name: string; size: number; type: string };
export type UploadValidation = { ok: true } | { ok: false; error: string };

const HTML_EXT = /\.html?$/i;

/** Pure, DOM-free validation for a dropped/browsed file before we read it.
 *  Accepts HTML by extension (.html/.htm) or MIME (text/html); enforces the byte cap. */
export function validateUploadFile(file: UploadFileMeta): UploadValidation {
  const isHtml = HTML_EXT.test(file.name) || file.type === 'text/html';
  if (!isHtml) return { ok: false, error: "That doesn’t look like an HTML file." };
  if (file.size > MAX_BYTES) return { ok: false, error: 'That file is too large (4.5 MB max).' };
  return { ok: true };
}

/** Human-readable file size for the attachment card: "512 B", "12.4 KB", "1.2 MB".
 *  No GB case — uploads are capped at 4.5 MB by validateUploadFile. */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const [value, unit] = bytes < 1024 * 1024 ? [bytes / 1024, 'KB'] : [bytes / (1024 * 1024), 'MB'];
  return `${value.toFixed(1).replace(/\.0$/, '')} ${unit}`;
}
