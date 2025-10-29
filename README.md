# Ninetailed Nuxt Bug Reproduction

This is a minimal Nuxt reproduction for a bug in the `@ninetailed/experience.js-utils@7.18.1` package.

Bootstrapped Nuxt with: `pnpm create nuxt@latest ninetailed-nuxt-repro`

## Steps to reproduce

1. `pnpm install`
2. `pnpm build`
3. `node .output/server/index.mjs`
4. Open <http://localhost:3000>
5. Observe the page loads with a 500. Check the server logs for the full error.

## Error message

```
 SyntaxError: Named export 'getAlpha2Codes' not found. The requested module 'i18n-iso-countries' is a CommonJS module, which may not support all module.exports as named exports.
  CommonJS modules can always be imported via the default export, for example using:

  import pkg from 'i18n-iso-countries';
  const { getAlpha2Codes } = pkg;

      at ModuleJob._instantiate (node:internal/modules/esm/module_job:228:21)
      at process.processTicksAndRejections (node:internal/process/task_queues:105:5)
      at async ModuleJob.run (node:internal/modules/esm/module_job:337:5)
      at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:651:26)
      at async file:///Users/leslieromero/dev/ninetailed-nuxt-repro/.output/server/chunks/routes/renderer.mjs:113:24
      at async Object.render (file:///Users/leslieromero/dev/ninetailed-nuxt-repro/.output/server/chunks/routes/renderer.mjs:303:20)
      at async Object.handler (file:///Users/leslieromero/dev/ninetailed-nuxt-repro/.output/server/chunks/nitro/nitro.mjs:4871:22)
      at async Object.handler (file:///Users/leslieromero/dev/ninetailed-nuxt-repro/.output/server/chunks/nitro/nitro.mjs:1661:19)
      at async Server.toNodeHandle (file:///Users/leslieromero/dev/ninetailed-nuxt-repro/.output/server/chunks/nitro/nitro.mjs:1932:7),
  statusCode: 500,
  fatal: false,
  unhandled: true,
  statusMessage: undefined,
  data: undefined
```
