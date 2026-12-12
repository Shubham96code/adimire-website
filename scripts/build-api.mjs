import { build } from 'esbuild';

await build({
  entryPoints: ['server/app.ts'],
  outfile: 'api/index.js',
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'cjs',
  packages: 'external',
  sourcemap: false,
  footer: {
    js: 'if (module.exports && module.exports.default) { module.exports = module.exports.default; }',
  },
});

console.log('[build-api] Built self-contained CommonJS function at api/index.js');
