import { copyFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const swaggerUiDirectory = dirname(require.resolve('swagger-ui-dist'));
const outputDirectory = resolve('public/swagger-ui');
const assets = ['swagger-ui-bundle.js', 'swagger-ui.css', 'LICENSE', 'NOTICE'];

await mkdir(outputDirectory, { recursive: true });
await Promise.all(
  assets.map((asset) =>
    copyFile(join(swaggerUiDirectory, asset), join(outputDirectory, asset)),
  ),
);
