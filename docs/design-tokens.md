---
name: design-tokens
description: Tokens de design do Resumate (cores, tipografia, espaçamento, bordas, sombras, movimento, camadas, breakpoints e tokens dos currículos). Use ao criar ou alterar qualquer interface do Resumate ou template de currículo, para manter a identidade visual consistente.
---

# Design Tokens — Resumate

Os tokens são a fonte única de verdade da identidade visual do Resumate. Eles não dependem de nenhuma tecnologia e podem ser convertidos para qualquer formato (variáveis CSS, temas, JSON etc.).

## Princípios visuais

- **Parceiro, não ferramenta fria**: interface acolhedora, com cantos suaves e tons quentes.
- **O currículo é o protagonista**: a interface usa cores neutras para não competir com a pré-visualização.
- **Clareza acima de decoração**: contraste alto, hierarquia evidente e pouco ruído visual.
- **Acessível por padrão**: todo texto sobre fundo atende ao contraste mínimo WCAG AA (4,5:1).

## Regras de uso

1. Componentes usam **tokens semânticos** (`color.text.primary`, `color.bg.surface`), nunca a paleta base nem valores fixos.
2. A paleta base só é usada para definir os tokens semânticos.
3. Todo espaçamento é múltiplo de 4 px e vem da escala `space`.
4. O tema escuro troca apenas os tokens semânticos. Os componentes não mudam.
5. Os tokens da seção **Currículo** valem só para os templates. A interface da plataforma não os usa, e os templates não usam os tokens da interface.

## Convenção de nomes

`categoria.grupo.variante`. Exemplos: `color.primary.600`, `color.text.secondary`, `space.4`, `radius.md`, `font.size.lg`.

---

## 1. Cores — paleta base

### Primary (Verde-mate)

Cor da marca. Transmite crescimento, confiança e calma.

| Token               | Valor     |
| ------------------- | --------- |
| `color.primary.50`  | `#EEF8F5` |
| `color.primary.100` | `#D5EEE7` |
| `color.primary.200` | `#ABDCCF` |
| `color.primary.300` | `#79C4B1` |
| `color.primary.400` | `#4AA892` |
| `color.primary.500` | `#2A8C76` |
| `color.primary.600` | `#1F725F` |
| `color.primary.700` | `#1A5B4D` |
| `color.primary.800` | `#164A3F` |
| `color.primary.900` | `#123D35` |
| `color.primary.950` | `#0A2420` |

### Accent (Coral)

Cor de destaque, usada com moderação: selos Pro, novidades e pontos de atenção positivos.

| Token              | Valor     |
| ------------------ | --------- |
| `color.accent.50`  | `#FFF4EE` |
| `color.accent.100` | `#FFE4D5` |
| `color.accent.200` | `#FFC6A8` |
| `color.accent.300` | `#FFA275` |
| `color.accent.400` | `#FB7F4A` |
| `color.accent.500` | `#F0622B` |
| `color.accent.600` | `#D24C1A` |
| `color.accent.700` | `#AD3C16` |
| `color.accent.800` | `#8A3217` |
| `color.accent.900` | `#702B16` |
| `color.accent.950` | `#3D1308` |

### Neutral (Cinza quente)

Base da interface: fundos, textos e bordas.

| Token               | Valor     |
| ------------------- | --------- |
| `color.neutral.0`   | `#FFFFFF` |
| `color.neutral.50`  | `#FAF9F7` |
| `color.neutral.100` | `#F3F2EF` |
| `color.neutral.200` | `#E6E4DF` |
| `color.neutral.300` | `#D3D0C9` |
| `color.neutral.400` | `#A8A49B` |
| `color.neutral.500` | `#75716A` |
| `color.neutral.600` | `#5E5A52` |
| `color.neutral.700` | `#46433D` |
| `color.neutral.800` | `#2E2C28` |
| `color.neutral.900` | `#1E1C1A` |
| `color.neutral.950` | `#121110` |

### Feedback

| Token           | 50 (fundo) | 600 (texto e ícone) | 700 (ênfase) |
| --------------- | ---------- | ------------------- | ------------ |
| `color.success` | `#ECFDF3`  | `#15803D`           | `#166534`    |
| `color.warning` | `#FFFAEB`  | `#B45309`           | `#92400E`    |
| `color.danger`  | `#FEF2F2`  | `#C0262D`           | `#991B1B`    |
| `color.info`    | `#EFF6FF`  | `#2563EB`           | `#1D4ED8`    |

---

## 2. Cores — tokens semânticos

| Token                   | Tema claro          | Tema escuro         | Uso                                        |
| ----------------------- | ------------------- | ------------------- | ------------------------------------------ |
| `color.bg.default`      | `neutral.50`        | `neutral.950`       | Fundo da página                            |
| `color.bg.surface`      | `neutral.0`         | `neutral.900`       | Cards, painéis, formulários                |
| `color.bg.raised`       | `neutral.0`         | `neutral.800`       | Menus, modais, popovers                    |
| `color.bg.subtle`       | `neutral.100`       | `neutral.800`       | Áreas secundárias, hover de linhas         |
| `color.bg.canvas`       | `neutral.200`       | `neutral.950`       | Área atrás da folha do currículo no editor |
| `color.bg.brand`        | `primary.600`       | `primary.400`       | Botão principal, elementos de marca        |
| `color.bg.brand-hover`  | `primary.700`       | `primary.300`       | Hover do botão principal                   |
| `color.bg.brand-subtle` | `primary.50`        | `primary.950`       | Item selecionado, destaque leve            |
| `color.bg.accent`       | `accent.500`        | `accent.400`        | Selo Pro, novidades                        |
| `color.text.primary`    | `neutral.900`       | `neutral.50`        | Texto principal                            |
| `color.text.secondary`  | `neutral.600`       | `neutral.300`       | Texto de apoio, legendas                   |
| `color.text.muted`      | `neutral.500`       | `neutral.400`       | Placeholders, texto desabilitado           |
| `color.text.on-brand`   | `neutral.0`         | `neutral.950`       | Texto sobre `bg.brand`                     |
| `color.text.brand`      | `primary.700`       | `primary.300`       | Links, texto de marca                      |
| `color.border.default`  | `neutral.200`       | `neutral.700`       | Bordas de cards e divisores                |
| `color.border.strong`   | `neutral.300`       | `neutral.600`       | Bordas de inputs                           |
| `color.border.brand`    | `primary.600`       | `primary.400`       | Input em foco, item selecionado            |
| `color.focus.ring`      | `primary.500`       | `primary.400`       | Anel de foco (navegação por teclado)       |
| `color.overlay`         | `neutral.950` a 50% | `neutral.950` a 70% | Fundo atrás de modais                      |

---

## 3. Tipografia

### Famílias

| Token                 | Fonte             | Uso                        |
| --------------------- | ----------------- | -------------------------- |
| `font.family.display` | Plus Jakarta Sans | Títulos e chamadas         |
| `font.family.body`    | Inter             | Interface e textos         |
| `font.family.mono`    | JetBrains Mono    | Códigos e valores técnicos |

Alternativa padrão para todas: fontes sans-serif do sistema.

### Tamanhos

| Token           | Tamanho | Altura de linha | Uso                            |
| --------------- | ------- | --------------- | ------------------------------ |
| `font.size.xs`  | 12 px   | 16 px           | Rótulos pequenos, selos        |
| `font.size.sm`  | 14 px   | 20 px           | Texto de apoio, inputs         |
| `font.size.md`  | 16 px   | 24 px           | Texto padrão                   |
| `font.size.lg`  | 18 px   | 28 px           | Texto de destaque              |
| `font.size.xl`  | 20 px   | 28 px           | Títulos de card                |
| `font.size.2xl` | 24 px   | 32 px           | Títulos de seção               |
| `font.size.3xl` | 30 px   | 36 px           | Títulos de página              |
| `font.size.4xl` | 36 px   | 44 px           | Títulos de destaque            |
| `font.size.5xl` | 48 px   | 56 px           | Hero da landing page           |
| `font.size.6xl` | 60 px   | 68 px           | Hero da landing page (desktop) |

### Pesos

| Token                  | Valor |
| ---------------------- | ----- |
| `font.weight.regular`  | 400   |
| `font.weight.medium`   | 500   |
| `font.weight.semibold` | 600   |
| `font.weight.bold`     | 700   |

### Espaçamento entre letras

| Token                  | Valor   | Uso                       |
| ---------------------- | ------- | ------------------------- |
| `font.tracking.tight`  | -0.02em | Títulos a partir de `2xl` |
| `font.tracking.normal` | 0       | Texto padrão              |
| `font.tracking.wide`   | 0.04em  | Rótulos em caixa alta     |

---

## 4. Espaçamento

Base de 4 px.

| Token       | Valor |
| ----------- | ----- |
| `space.0`   | 0     |
| `space.0.5` | 2 px  |
| `space.1`   | 4 px  |
| `space.2`   | 8 px  |
| `space.3`   | 12 px |
| `space.4`   | 16 px |
| `space.5`   | 20 px |
| `space.6`   | 24 px |
| `space.8`   | 32 px |
| `space.10`  | 40 px |
| `space.12`  | 48 px |
| `space.16`  | 64 px |
| `space.20`  | 80 px |
| `space.24`  | 96 px |

---

## 5. Bordas e cantos

| Token         | Valor   | Uso                    |
| ------------- | ------- | ---------------------- |
| `radius.none` | 0       | Folha do currículo     |
| `radius.sm`   | 4 px    | Selos, checkboxes      |
| `radius.md`   | 8 px    | Botões, inputs         |
| `radius.lg`   | 12 px   | Cards, menus           |
| `radius.xl`   | 16 px   | Modais, painéis        |
| `radius.2xl`  | 24 px   | Blocos da landing page |
| `radius.full` | 9999 px | Avatares, pílulas      |

| Token                  | Valor |
| ---------------------- | ----- |
| `border.width.default` | 1 px  |
| `border.width.strong`  | 2 px  |
| `focus.ring.width`     | 3 px  |
| `focus.ring.offset`    | 2 px  |

---

## 6. Sombras

| Token          | Valor                                                           | Uso                                       |
| -------------- | --------------------------------------------------------------- | ----------------------------------------- |
| `shadow.xs`    | `0 1px 2px rgba(18,17,16,0.06)`                                 | Inputs, botões secundários                |
| `shadow.sm`    | `0 1px 3px rgba(18,17,16,0.08), 0 1px 2px rgba(18,17,16,0.04)`  | Cards                                     |
| `shadow.md`    | `0 4px 12px rgba(18,17,16,0.08)`                                | Cards em hover, dropdowns                 |
| `shadow.lg`    | `0 12px 24px rgba(18,17,16,0.10)`                               | Popovers, menus                           |
| `shadow.xl`    | `0 24px 48px rgba(18,17,16,0.14)`                               | Modais                                    |
| `shadow.paper` | `0 2px 4px rgba(18,17,16,0.06), 0 8px 24px rgba(18,17,16,0.10)` | Folha do currículo no editor e na galeria |

No tema escuro, as sombras usam o dobro da opacidade.

---

## 7. Movimento

| Token                     | Valor                        | Uso                                   |
| ------------------------- | ---------------------------- | ------------------------------------- |
| `motion.duration.instant` | 100 ms                       | Hover, mudanças de cor                |
| `motion.duration.fast`    | 150 ms                       | Botões, toggles                       |
| `motion.duration.normal`  | 200 ms                       | Dropdowns, tooltips                   |
| `motion.duration.slow`    | 300 ms                       | Modais, painéis laterais              |
| `motion.duration.slower`  | 500 ms                       | Troca de template na pré-visualização |
| `motion.easing.standard`  | `cubic-bezier(0.2, 0, 0, 1)` | Movimentos em geral                   |
| `motion.easing.enter`     | `cubic-bezier(0, 0, 0.2, 1)` | Elementos entrando                    |
| `motion.easing.exit`      | `cubic-bezier(0.4, 0, 1, 1)` | Elementos saindo                      |

Quando o usuário pede movimento reduzido nas configurações do sistema, todas as durações viram 0, exceto mudanças de cor.

---

## 8. Camadas (z-index)

| Token        | Valor |
| ------------ | ----- |
| `z.base`     | 0     |
| `z.dropdown` | 1000  |
| `z.sticky`   | 1100  |
| `z.overlay`  | 1300  |
| `z.modal`    | 1400  |
| `z.toast`    | 1500  |
| `z.tooltip`  | 1600  |

---

## 9. Breakpoints

| Token            | Largura mínima | Layout do editor                             |
| ---------------- | -------------- | -------------------------------------------- |
| `breakpoint.sm`  | 640 px         | Formulário e pré-visualização em abas        |
| `breakpoint.md`  | 768 px         | Formulário e pré-visualização em abas        |
| `breakpoint.lg`  | 1024 px        | Formulário e pré-visualização lado a lado    |
| `breakpoint.xl`  | 1280 px        | Lado a lado, com a lista de seções visível   |
| `breakpoint.2xl` | 1536 px        | Lado a lado, com a pré-visualização ampliada |

---

## 10. Tamanhos de componentes

| Token                    | Valor   |
| ------------------------ | ------- |
| `size.control.sm`        | 32 px   |
| `size.control.md`        | 40 px   |
| `size.control.lg`        | 48 px   |
| `size.icon.sm`           | 16 px   |
| `size.icon.md`           | 20 px   |
| `size.icon.lg`           | 24 px   |
| `size.header.height`     | 64 px   |
| `size.editor.form-width` | 480 px  |
| `size.container.max`     | 1280 px |
| `size.touch-target.min`  | 44 px   |

---

## 11. Currículo (templates)

Tokens usados apenas dentro dos templates de currículo, tanto na pré-visualização quanto no PDF.

### Página

| Token                        | Valor       |
| ---------------------------- | ----------- |
| `resume.page.width`          | 210 mm (A4) |
| `resume.page.height`         | 297 mm (A4) |
| `resume.page.margin.compact` | 12 mm       |
| `resume.page.margin.default` | 16 mm       |
| `resume.page.margin.relaxed` | 20 mm       |
| `resume.page.background`     | `#FFFFFF`   |

### Cores de destaque (escolhidas pelo usuário)

Todas têm contraste mínimo de 4,5:1 sobre branco, para que títulos e links continuem legíveis.

| Token                      | Nome       | Valor     |
| -------------------------- | ---------- | --------- |
| `resume.accent.graphite`   | Grafite    | `#2E2C28` |
| `resume.accent.mate`       | Verde-mate | `#1F725F` |
| `resume.accent.navy`       | Marinho    | `#1E3A5F` |
| `resume.accent.petrol`     | Petróleo   | `#155E75` |
| `resume.accent.plum`       | Ameixa     | `#5B3A8C` |
| `resume.accent.wine`       | Vinho      | `#7A1F3D` |
| `resume.accent.terracotta` | Terracota  | `#AD3C16` |
| `resume.accent.mustard`    | Mostarda   | `#7A5C0E` |

### Texto do currículo

| Token                   | Valor     |
| ----------------------- | --------- |
| `resume.text.primary`   | `#1E1C1A` |
| `resume.text.secondary` | `#5E5A52` |
| `resume.divider`        | `#E6E4DF` |

### Fontes (escolhidas pelo usuário)

Fontes com texto selecionável no PDF e boa leitura por sistemas de triagem (ATS).

| Token                      | Fonte          | Estilo      |
| -------------------------- | -------------- | ----------- |
| `resume.font.inter`        | Inter          | Moderna     |
| `resume.font.lato`         | Lato           | Amigável    |
| `resume.font.plex`         | IBM Plex Sans  | Técnica     |
| `resume.font.source-serif` | Source Serif 4 | Clássica    |
| `resume.font.merriweather` | Merriweather   | Tradicional |
| `resume.font.garamond`     | EB Garamond    | Elegante    |

### Escala tipográfica do currículo

| Token                         | Tamanho | Uso                         |
| ----------------------------- | ------- | --------------------------- |
| `resume.font.size.name`       | 26 pt   | Nome                        |
| `resume.font.size.headline`   | 13 pt   | Cargo desejado              |
| `resume.font.size.section`    | 12 pt   | Títulos das seções          |
| `resume.font.size.item-title` | 10.5 pt | Empresa, cargo, instituição |
| `resume.font.size.body`       | 10 pt   | Texto corrido e tópicos     |
| `resume.font.size.meta`       | 9 pt    | Datas, cidade, contato      |
| `resume.line-height`          | 1.4     | Todo o texto do currículo   |

### Espaçamento do currículo

| Token                  | Valor  | Uso                      |
| ---------------------- | ------ | ------------------------ |
| `resume.space.section` | 7 mm   | Entre seções             |
| `resume.space.item`    | 4 mm   | Entre itens de uma seção |
| `resume.space.bullet`  | 1.5 mm | Entre tópicos            |
