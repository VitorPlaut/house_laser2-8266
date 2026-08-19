# House Laser — site de vendas (em construção)

## Decisões
- Stack: template gerenciado (Bun/Vite/React/Hono/Drizzle). Porta web 4200.
- Visual: preto grafite + dourado. Fonts Marcellus + Poppins. design.md escrito.
- 51 produtos extraídos do PDF (refs 001–0051, 3 categorias). Imagens recortadas com fundo transparente em `packages/web/public/images/products/ref-0XX.png`.
- Logo e hero extraídos do PDF: `/images/logo.png`, `/images/hero.jpg`, `/images/gift.jpg`.
- Preço "Sob consulta" por padrão; admin define preços.
- Pagamento: Mercado Pago (checkout preference). Sem token → modo simulado.
- Admin: senha via env ADMIN_PASSWORD (default houselaser2026), token stateless.

## Feito
- [x] app_init, assets, design.md, env vars

## A fazer
- [ ] schema + seed catálogo
- [ ] api routes: products, quotes, testimonials, contact, admin, upload, webhook MP
- [ ] frontend: layout, home, catálogo, produto, carrinho, pedido, contato, pagamento, admin
- [ ] build + deliver
- [ ] pedir secrets (MERCADO_PAGO_ACCESS_TOKEN, ADMIN_PASSWORD)

## 2026-08-16 — verificação final
- tsc --noEmit: limpo. bun run build: OK.
- Fluxo E2E testado via API e UI: catálogo -> produto -> carrinho -> orçamento -> admin define valor -> link de pagamento (simulado).
- Correções: padding do campo de busca (.field-search), header mobile (.btn-desktop-only + logo menor).
- Dados de teste limpos (quotes/messages zerados, preço ref 001 volta a "Sob consulta").
- Dev server: porta 5173.
