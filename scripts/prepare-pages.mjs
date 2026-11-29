import { readdir, copyFile } from 'node:fs/promises';
import { join } from 'node:path';

// Some Next.js 16 exports emit nested segment payloads while the client
// requests dotted filenames. Static hosts cannot rewrite these requests.
// Preserve the originals and provide the matching aliases when needed.
async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) await aliasSegments(path, directory, entry.name);
    else await visit(path);
  }
}

async function aliasSegments(directory, destination, prefix) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await aliasSegments(path, destination, name);
    else if (entry.name.endsWith('.txt')) await copyFile(path, join(destination, name));
  }
}

await visit('out');
