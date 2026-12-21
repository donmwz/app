import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, '.vercel-static');
const staticFiles = ['index.html', 'site.webmanifest', 'client.js', 'arcade-rules.js', 'arcade.css', 'credits.js', 'styles.css', 'themes', 'assets', 'data', 'music'];

await mkdir(output, { recursive: true });
for (const file of staticFiles) {
  await cp(resolve(root, file), resolve(output, file), { recursive: true });
}
