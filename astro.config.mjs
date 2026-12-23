import { defineConfig } from 'astro/config';
import loja from './src/data/loja.json' with { type: 'json' };

export default defineConfig({
  site: loja.site,
  // Endereços do site antigo continuam funcionando.
  redirects: {
    '/busca': '/estoque',
    '/veiculos/financiamento': '/financiamento',
    '/simular-financiamento': '/financiamento',
    '/consignacao': '/vender',
  },
  server: { host: true, allowedHosts: ['.e2b.app'] },
  devToolbar: { enabled: false },
});
