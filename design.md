# House Laser — Design System

Marca de brindes e produtos personalizados (laser/gravação) de Chapecó–SC.
Direção: **sofisticado escuro** — preto grafite + dourado, com sensação de metal gravado.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0A0A0B` | fundo principal |
| `--ink-2` | `#111113` | superfícies / cards |
| `--ink-3` | `#1A1A1D` | hover, bordas internas |
| `--gold` | `#E3B34F` | acento principal (CTA, hairlines, refs) |
| `--gold-soft` | `#F4D89B` | topo do gradiente dourado, títulos em destaque |
| `--gold-deep` | `#A87A24` | base do gradiente, sombras douradas |
| `--cream` | `#F4EFE6` | texto principal |
| `--muted` | `#9A938A` | texto secundário |
| `--line` | `rgba(227,179,79,0.18)` | hairlines douradas |

Regra: dourado é acento, nunca área grande. Superfícies escuras + 1 brilho radial dourado por seção no máximo.

## Tipografia

- Display: **Marcellus** (serif com ar de gravação) — h1–h3, refs, números.
- Corpo: **Poppins** — parágrafos, UI, botões.
- Escala: h1 clamp(2.6rem, 6vw, 5rem) / h2 clamp(2rem, 4vw, 3.2rem) / body 1rem–1.0625rem, line-height 1.7.
- Letter-spacing negativo em displays (-0.02em); positivo (0.18em) em eyebrows/labels maiúsculos.

## Layout

- Container 1240px, padding lateral 20–32px.
- Grid assimétrico no hero (7/5) e nas seções "sobre"/"processo".
- Cards de produto: fundo `--ink-2`, hairline dourada no hover, imagem em recorte PNG sobre gradiente radial suave.
- Espaçamento generoso: seções com `py-24` a `py-32`.

## Fundos e texturas

- Grain sutil (`.noise`) sobre o fundo em todas as páginas.
- Glow radial dourado (`.glow`) atrás do hero e de blocos de CTA.
- Hairlines 1px douradas para dividir seções, nunca bordas grossas.

## Movimento

- Um load orquestrado: reveal em stagger (translateY 18px + opacity) via IntersectionObserver (`<Reveal>`).
- Hover: elevação leve + brilho dourado; transições 200–400ms ease-out.
- Sem animações decorativas concorrentes.

## Componentes-chave

- `SiteHeader` — fixo, blur, logo circular + menu + contador do carrinho.
- `WhatsappFloat` — botão flutuante fixo (bottom-right), verde WhatsApp com anel dourado.
- `ProductCard` — ref em dourado mono, nome em Marcellus, preço ou "Sob consulta", CTA "Personalizar".
- `Reveal` — wrapper de animação de entrada.
- Botões: primário = gradiente dourado com texto grafite; secundário = outline dourado; ghost = texto creme.

## Idioma / conteúdo

Todo o site em pt-BR. Preços "Sob consulta" quando não definidos no admin.
Contato: WhatsApp 49 98872-1313 e 49 98926-9533 · houselaser1@gmail.com · @houselaser_ · Linha Colônia Bacia, Chapecó–SC · CNPJ 65.472.488/0001-03.
