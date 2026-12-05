# Design Prompt Collection

AI-refined prompts for **landing pages**, **animations**, **motion graphics**, **concepts**, **games**, **webgl**, **editorial**, and **interfaces**.

Each entry has a shared prompt brief; **model runs** live under `runs/<model-slug>/` (demo + screenshot) so models never overwrite each other.

| Entries | Model runs | Polished | Draft |
|--------:|-----------:|---------:|------:|
| 341 | 648 | 300 | 41 |

## Quick start

```bash
npm run ai:new -- -c landing-pages -n 3
npm run pipeline    # ai:build → shots → pages → README
```

README + `index.json` + `catalog.json` are **auto-generated** by `npm run build` / `shots` / `pipeline`.

Machine index: [`index.json`](./index.json) · Agents: [`AGENTS.md`](./AGENTS.md) · Automation: [`automation/README.md`](./automation/README.md)

---

## Landing Pages

### Anodized Aluminum Heatsink Fins

A landing page for 'Thermal Flow', a high-end audio amplifier brand, where the hero is a macro view of aluminum heatsink fins that gently sway like wind chimes when hovered, visualizing airflow and cooling capacity.

**Status:** polished · `thermal` `aluminum` `cooling` `geometry` `industrial-design` `heat-dissipation` `matte-grey` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/anodized-aluminum-heatsink-fins/prompt.md) · [extended](prompts/landing-pages/anodized-aluminum-heatsink-fins/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/anodized-aluminum-heatsink-fins/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 372ms | 248s | 6 | [open](prompts/landing-pages/anodized-aluminum-heatsink-fins/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/anodized-aluminum-heatsink-fins/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 143s | 3 | [open](prompts/landing-pages/anodized-aluminum-heatsink-fins/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Apothecary Cabinet Organization

A landing page for 'Cabinet & Code', a digital knowledge management tool. The interface mimics a physical library card catalog or apothecary cabinet with sliding drawers and precise indexing.

**Status:** polished · `library` `cabinet` `organization` `north-light` `serif` `trust` `indexing` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/apothecary-cabinet-organization/prompt.md) · [extended](prompts/landing-pages/apothecary-cabinet-organization/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/apothecary-cabinet-organization/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 166ms | 390s | 6 | [open](prompts/landing-pages/apothecary-cabinet-organization/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/apothecary-cabinet-organization/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 196s | 1 | [open](prompts/landing-pages/apothecary-cabinet-organization/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Archer Scope Stabilization

A precision archery gear site where the hero is a scope view. Content is blurred until the user 'breathes' (click/hold) to stabilize the image into sharp focus.

**Status:** polished · `archery` `focus` `blur` `green` `black` `target` `zen` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/archer-scope-stabilization/prompt.md) · [extended](prompts/landing-pages/archer-scope-stabilization/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/archer-scope-stabilization/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.3s | 409s | 9 | [open](prompts/landing-pages/archer-scope-stabilization/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/archer-scope-stabilization/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 735ms | 167s | 7 | [open](prompts/landing-pages/archer-scope-stabilization/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Barista Pour-Over Precision

A high-end coffee equipment landing page focused on the physics of pour-over brewing. Features fluid dynamics animations, technical specs, and a sterile, clinical aesthetic with steam accents.

**Status:** polished · `coffee` `pour-over` `precision` `flow` `water` `minimal` `hospitality` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/barista-pour-over-precision/prompt.md) · [extended](prompts/landing-pages/barista-pour-over-precision/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/barista-pour-over-precision/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 198s | 6 | [open](prompts/landing-pages/barista-pour-over-precision/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/barista-pour-over-precision/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 628ms | 253s | 2 | [open](prompts/landing-pages/barista-pour-over-precision/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Beacon Signal Nav

A dark-mode navigation landing page using rotating light beams, radar-like interfaces, and high-visibility safety greens.

**Status:** polished · `maritime` `navigation` `signal` `light` `minimalist` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/beacon-signal-nav/prompt.md) · [extended](prompts/landing-pages/beacon-signal-nav/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/beacon-signal-nav/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.7s | 9 | [open](prompts/landing-pages/beacon-signal-nav/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/beacon-signal-nav/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 211s | 3 | [open](prompts/landing-pages/beacon-signal-nav/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Blueprint Titling Block

A landing page for 'Draft & Scale', a structural engineering firm, using the strict formatting of an architectural drawing's titling block to organize content.

**Status:** polished · `blueprint` `engineering` `titling-block` `technical` `cyan` `grid` `drafting` `structured` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/blueprint-titling-block/prompt.md) · [extended](prompts/landing-pages/blueprint-titling-block/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/blueprint-titling-block/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.3s | 387s | 8 | [open](prompts/landing-pages/blueprint-titling-block/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/blueprint-titling-block/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 750ms | 264s | 1 | [open](prompts/landing-pages/blueprint-titling-block/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Boulangerie Crumb Structure

A bakery landing page visualizing bread crumb structure as architecture, using warm beige tones, irregular grids, and soft, airy motion to convey lightness and fermentation time.

**Status:** polished · `bread` `bakery` `crumb` `porous` `warm` `tactile` `artisanal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/boulangerie-crumb-structure/prompt.md) · [extended](prompts/landing-pages/boulangerie-crumb-structure/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/boulangerie-crumb-structure/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 226s | 6 | [open](prompts/landing-pages/boulangerie-crumb-structure/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/boulangerie-crumb-structure/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 805ms | 265s | 2 | [open](prompts/landing-pages/boulangerie-crumb-structure/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Broadsheet Column Cascade

A landing page for 'The Daily Wire' news aggregator. Multi-column newspaper layout with justified text, drop caps, and 'breaking news' ticker tape.

**Status:** polished · `newspaper` `columns` `typography` `editorial` `news` `monochrome` `layout` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/broadsheet-column-cascade/prompt.md) · [extended](prompts/landing-pages/broadsheet-column-cascade/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/broadsheet-column-cascade/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.1s | 677s | 9 | [open](prompts/landing-pages/broadsheet-column-cascade/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/broadsheet-column-cascade/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 642ms | 227s | 8 | [open](prompts/landing-pages/broadsheet-column-cascade/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Brushed Steel Knob Rail

A landing page for 'Rail & Knob', a premium cabinet hardware brand. The hero features a horizontal rail with draggable steel knobs that snap into place with magnetic resistance, revealing product details on click.

**Status:** polished · `hardware` `knobs` `brushed-steel` `rail` `interactive` `industrial` `tactile` `monochrome` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/brushed-steel-knob-rail/prompt.md) · [extended](prompts/landing-pages/brushed-steel-knob-rail/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/brushed-steel-knob-rail/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 601s | 9 | [open](prompts/landing-pages/brushed-steel-knob-rail/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/brushed-steel-knob-rail/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 131s | 3 | [open](prompts/landing-pages/brushed-steel-knob-rail/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Butcher Block Grain Map

A landing page for 'Cleaver & Co.', a professional knife brand, using wood grain topography as a visual map where knives 'cut' through the texture to reveal product details.

**Status:** polished · `butcher` `wood-grain` `knife` `steel` `topography` `cut` `precision` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/butcher-block-grain-map/prompt.md) · [extended](prompts/landing-pages/butcher-block-grain-map/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/butcher-block-grain-map/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.3s | 611s | 6 | [open](prompts/landing-pages/butcher-block-grain-map/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/butcher-block-grain-map/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 231s | 2 | [open](prompts/landing-pages/butcher-block-grain-map/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cactus Core Eco

A landing page for 'Cactus Core', an eco-conscious product brand using cactus-based materials. Features organic shapes, vibrant cactus-green accents, and macro photography of plant textures on a clay background.

**Status:** polished · `botanical` `desert` `eco` `product` `nature` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/cactus-core-eco/prompt.md) · [extended](prompts/landing-pages/cactus-core-eco/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/cactus-core-eco/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.9s | 6 | [open](prompts/landing-pages/cactus-core-eco/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/cactus-core-eco/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 255s | 2 | [open](prompts/landing-pages/cactus-core-eco/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cast Iron Seasoning Gloss

Landing page for 'Iron & Fire' cookware. Deep black backgrounds with subtle, oily specular highlights that react to cursor movement, simulating a seasoned pan surface.

**Status:** polished · `cast-iron` `seasoning` `gloss` `kitchen` `heat` `black` `tactile` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/cast-iron-seasoning-gloss/prompt.md) · [extended](prompts/landing-pages/cast-iron-seasoning-gloss/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/cast-iron-seasoning-gloss/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.3s | 628s | 6 | [open](prompts/landing-pages/cast-iron-seasoning-gloss/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/cast-iron-seasoning-gloss/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 161s | 6 | [open](prompts/landing-pages/cast-iron-seasoning-gloss/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Caviar Shell Luxe Plate

An ultra-luxury caviar brand landing page using pearl-like textures, deep blacks, and gold accents. Focuses on the spherical perfection of the product and the ritual of serving.

**Status:** polished · `caviar` `luxury` `gastronomy` `pearl` `black` `gold` `fine-dining` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/caviar-shell-luxe-plate/prompt.md) · [extended](prompts/landing-pages/caviar-shell-luxe-plate/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/caviar-shell-luxe-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 235ms | 338s | 6 | [open](prompts/landing-pages/caviar-shell-luxe-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/caviar-shell-luxe-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 641ms | 260s | 2 | [open](prompts/landing-pages/caviar-shell-luxe-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ceramic Insulator Curve

A landing page for 'Porcelain & Flux', a supplier of high-voltage ceramic insulators. The hero visualizes the hysteresis loop of ceramic material properties using elegant, warm-toned data graphics.

**Status:** polished · `ceramic` `insulation` `electrical` `data-visualization` `hysteresis` `industrial` `warm-neutral` `engineering` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/ceramic-insulator-hysteresis/prompt.md) · [extended](prompts/landing-pages/ceramic-insulator-hysteresis/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/ceramic-insulator-hysteresis/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.3s | 542s | 8 | [open](prompts/landing-pages/ceramic-insulator-hysteresis/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/ceramic-insulator-hysteresis/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 953ms | 182s | 2 | [open](prompts/landing-pages/ceramic-insulator-hysteresis/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Charcoal Grill Ember Grid

A high-end BBQ equipment landing page where the hero is a dark steel grate. Hovering over 'grates' reveals glowing embers beneath, simulating heat intensity and airflow control.

**Status:** polished · `bbq` `ember` `grill` `heat` `grid` `smoke` `industrial` `night` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/charcoal-grill-ember-grid/prompt.md) · [extended](prompts/landing-pages/charcoal-grill-ember-grid/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/charcoal-grill-ember-grid/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.3s | 458s | 9 | [open](prompts/landing-pages/charcoal-grill-ember-grid/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/charcoal-grill-ember-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 125s | 1 | [open](prompts/landing-pages/charcoal-grill-ember-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Chime Resonance Brand

A sonic branding landing page for Chime, where typography vibrates with audio frequencies and letters act as resonant chambers.

**Status:** polished · `audio` `haptic` `sonic` `identity` `landing` `kinetic-type` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/chime-resonance-brand/prompt.md) · [extended](prompts/landing-pages/chime-resonance-brand/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/chime-resonance-brand/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.0s | 9 | [open](prompts/landing-pages/chime-resonance-brand/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/chime-resonance-brand/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 642ms | 147s | 1 | [open](prompts/landing-pages/chime-resonance-brand/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Code Canvas Dev Tool

A landing page for 'Code Canvas', a new developer tool. The hero is a live code editor simulation where comments turn into UI elements.

**Status:** polished · `developer` `code` `monospace` `terminal` `landing` `dark-mode` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/code-canvas-dev-tool/prompt.md) · [extended](prompts/landing-pages/code-canvas-dev-tool/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/code-canvas-dev-tool/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.0s | 6 | [open](prompts/landing-pages/code-canvas-dev-tool/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/code-canvas-dev-tool/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 561ms | 188s | 6 | [open](prompts/landing-pages/code-canvas-dev-tool/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Codex Leaf Gold Illumination

A landing page for a digital manuscript archive, featuring gold-leaf drop caps, vellum textures, and static, dignified typography that evokes the permanence of handwritten records.

**Status:** polished · `illuminated-manuscript` `gold-leaf` `digital-archive` `historical-tech` `trust` `serif` `static` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/codex-leaf-gold-illumination/prompt.md) · [extended](prompts/landing-pages/codex-leaf-gold-illumination/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/codex-leaf-gold-illumination/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.3s | 9 | [open](prompts/landing-pages/codex-leaf-gold-illumination/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/codex-leaf-gold-illumination/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 668ms | 162s | 1 | [open](prompts/landing-pages/codex-leaf-gold-illumination/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Coffee Roast Airflow Turbulence

A coffee roaster landing page visualizing the thermodynamics of the roast profile using airflow vector fields and heat maps.

**Status:** polished · `coffee` `roasting` `airflow` `heat` `industrial` `orange` `black` `physics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/coffee-roast-airflow-turbulence/prompt.md) · [extended](prompts/landing-pages/coffee-roast-airflow-turbulence/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/coffee-roast-airflow-turbulence/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 248ms | 629s | 8 | [open](prompts/landing-pages/coffee-roast-airflow-turbulence/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/coffee-roast-airflow-turbulence/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 163s | 5 | [open](prompts/landing-pages/coffee-roast-airflow-turbulence/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cold Brew Drip Rhythm

A minimalist landing page for 'Slow Drip Coffee'. The hero visualizes the slow drip process: a single drop falls every 2 seconds, creating ripples that reveal product info. Dark, clean, precise.

**Status:** polished · `coffee` `cold-brew` `drip` `rhythm` `time` `minimal` `clean` `dark` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/cold-brew-drip-rhythm/prompt.md) · [extended](prompts/landing-pages/cold-brew-drip-rhythm/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/cold-brew-drip-rhythm/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.9s | 292s | 8 | [open](prompts/landing-pages/cold-brew-drip-rhythm/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/cold-brew-drip-rhythm/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 657ms | 112s | 2 | [open](prompts/landing-pages/cold-brew-drip-rhythm/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cold Chain Logistics

A utility landing page for 'FrostLine', a temperature-sensitive logistics provider, using frost patterns, warning labels, and industrial stencil typography.

**Status:** polished · `logistics` `cold-chain` `utility` `warning` `infrastructure` `monospace` `stencil` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/cold-chain-logistics/prompt.md) · [extended](prompts/landing-pages/cold-chain-logistics/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/cold-chain-logistics/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.7s | 9 | [open](prompts/landing-pages/cold-chain-logistics/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/cold-chain-logistics/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 650ms | 135s | 4 | [open](prompts/landing-pages/cold-chain-logistics/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cyanotype Indexing System

A data indexing interface styled as a large-format cyanotype print, where user interactions act as a UV light source, revealing hidden layers of information through chemical bleaching effects.

**Status:** polished · `cyanotype` `blueprint` `indexing` `light-etching` `trust` `archive` `prussian-blue` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/cyanotype-indexing-system/prompt.md) · [extended](prompts/landing-pages/cyanotype-indexing-system/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/cyanotype-indexing-system/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 345ms | 321s | 8 | [open](prompts/landing-pages/cyanotype-indexing-system/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/cyanotype-indexing-system/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 779ms | 84s | 1 | [open](prompts/landing-pages/cyanotype-indexing-system/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Fermentation Clock Timer

A landing page for 'Yeast & Time', a home fermentation kit brand, using a real-time clock visualization where bubbles rise to indicate the progress of a batch.

**Status:** draft · `fermentation` `time` `clock` `bubbles` `patience` `craft` `amber` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/fermentation-clock-timer/prompt.md) · [extended](prompts/landing-pages/fermentation-clock-timer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 321ms | 510s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/fermentation-clock-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 680ms | 159s | 7 | [open](prompts/landing-pages/fermentation-clock-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Fermentation Vault

Landing page for 'Microbe & Time', a fermentation supply brand. Dark, mysterious aesthetic with glowing amber lights inside glass jars, emphasizing the slow, living process.

**Status:** polished · `fermentation` `kobo` `dark-mode` `time` `microbial` `craft` `amber` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/fermentation-vault/prompt.md) · [extended](prompts/landing-pages/fermentation-vault/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/fermentation-vault/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.5s | 9 | [open](prompts/landing-pages/fermentation-vault/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/fermentation-vault/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 808ms | 293s | 5 | [open](prompts/landing-pages/fermentation-vault/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Firefly Swarm Choreography

A landing page for 'Lumina Nights', a luxury outdoor event planning service. Features a dark canvas where user interaction guides a swarm of glowing fireflies, forming patterns that reveal event details.

**Status:** polished · `fireflies` `swarm` `particles` `night-sky` `interactive` `romantic` `minimal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/firefly-swarm-choreography/prompt.md) · [extended](prompts/landing-pages/firefly-swarm-choreography/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/firefly-swarm-choreography/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.2s | 302s | 8 | [open](prompts/landing-pages/firefly-swarm-choreography/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/firefly-swarm-choreography/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 654ms | 211s | 5 | [open](prompts/landing-pages/firefly-swarm-choreography/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Forge and Roast Coffee Lab

A dark, industrial coffee-roaster landing page with ember-red accents, hard grid rules, product close-ups, and a quiet scroll sequence.

**Status:** draft · `coffee` `retail` `product` `industrial` `landing`

[prompt](prompts/landing-pages/forge-and-roast-coffee-lab/prompt.md) · [extended](prompts/landing-pages/forge-and-roast-coffee-lab/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/forge-and-roast-coffee-lab/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.9s | 8 | [open](prompts/landing-pages/forge-and-roast-coffee-lab/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/forge-and-roast-coffee-lab/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 751ms | 124s | 1 | [open](prompts/landing-pages/forge-and-roast-coffee-lab/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Glyph Foundry Typespecimen

A typeface foundry landing page for 'Glyph', where the hero is a live, editable specimen. Users can change weight, width, and case in real-time.

**Status:** polished · `typography` `typeface` `editorial` `specimen` `landing` `minimalist` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/glyph-foundry-typespecimen/prompt.md) · [extended](prompts/landing-pages/glyph-foundry-typespecimen/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/glyph-foundry-typespecimen/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.1s | 9 | [open](prompts/landing-pages/glyph-foundry-typespecimen/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/glyph-foundry-typespecimen/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 633ms | 120s | 7 | [open](prompts/landing-pages/glyph-foundry-typespecimen/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Gridlock Transit Alert

A high-contrast transit disruption landing page using hazard stripes, monospaced status labels, and urgent but calm signal logic.

**Status:** polished · `transit` `utility` `warning` `infrastructure` `high-contrast` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/gridlock-transit-alert/prompt.md) · [extended](prompts/landing-pages/gridlock-transit-alert/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/gridlock-transit-alert/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 4.2s | 9 | [open](prompts/landing-pages/gridlock-transit-alert/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/gridlock-transit-alert/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 708ms | 98s | 6 | [open](prompts/landing-pages/gridlock-transit-alert/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Gym Rack Iron Structure

A strength training equipment site built around a visible steel rack grid. Content snaps into the grid lines with heavy, magnetic precision.

**Status:** polished · `weightlifting` `steel` `grid` `heavy` `grey` `structural` `strength` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/gym-rack-iron-structure/prompt.md) · [extended](prompts/landing-pages/gym-rack-iron-structure/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/gym-rack-iron-structure/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 435s | 8 | [open](prompts/landing-pages/gym-rack-iron-structure/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/gym-rack-iron-structure/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 124s | 2 | [open](prompts/landing-pages/gym-rack-iron-structure/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Halyard Marine Forecast

A weather-intelligence landing page for Halyard, a marine routing startup, built around a live route ribbon and cold, technical typography.

**Status:** draft · `maritime` `weather` `data-viz` `landing` `motion`

[prompt](prompts/landing-pages/halyard-marine-forecast/prompt.md) · [extended](prompts/landing-pages/halyard-marine-forecast/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/halyard-marine-forecast/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 4.5s | 8 | [open](prompts/landing-pages/halyard-marine-forecast/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/halyard-marine-forecast/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 923ms | 259s | 2 | [open](prompts/landing-pages/halyard-marine-forecast/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hand-Thrown Pottery Wheel

Interactive landing page for 'Clay & Core' pottery studio. A central spinning wheel element responds to mouse drag, mimicking the resistance of wet clay.

**Status:** polished · `ceramics` `pottery` `clay` `spinning` `tactile` `craft` `wheel` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/hand-thrown-pottery-wheel/prompt.md) · [extended](prompts/landing-pages/hand-thrown-pottery-wheel/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/hand-thrown-pottery-wheel/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 541s | 7 | [open](prompts/landing-pages/hand-thrown-pottery-wheel/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/hand-thrown-pottery-wheel/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 744ms | 266s | 4 | [open](prompts/landing-pages/hand-thrown-pottery-wheel/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### High Voltage Grid

A landing page for 'VoltEdge', an energy grid management software, featuring hazard stripes, electrical warning icons, and a stark, high-contrast utility aesthetic.

**Status:** polished · `energy` `infrastructure` `warning` `hazard` `electric` `monospace` `stamps` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/high-voltage-grid/prompt.md) · [extended](prompts/landing-pages/high-voltage-grid/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/high-voltage-grid/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.8s | 8 | [open](prompts/landing-pages/high-voltage-grid/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/high-voltage-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 189s | 3 | [open](prompts/landing-pages/high-voltage-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Index Card Sort System

A landing page for \\\\"SortWell,\\\\" a research organization tool, using a stacked index card aesthetic, hand-drawn underlines, and a clean, paper-like background to evoke organized thinking.

**Status:** polished · `index-card` `research` `physical` `stack` `handwritten` `organization` `minimal` `trust` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/index-card-sort-system/prompt.md) · [extended](prompts/landing-pages/index-card-sort-system/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/index-card-sort-system/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.3s | 9 | [open](prompts/landing-pages/index-card-sort-system/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/index-card-sort-system/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 661ms | 215s | 4 | [open](prompts/landing-pages/index-card-sort-system/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Kiln Commerce Drop

Product-drop landing for Kiln ceramics: object as full-bleed hero, restrained type, one purchase CTA — craft heat without rustic cliché.

**Status:** draft · `commerce` `product` `warm` `craft` `launch`

[prompt](prompts/landing-pages/kiln-commerce-drop/prompt.md) · [extended](prompts/landing-pages/kiln-commerce-drop/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/kiln-commerce-drop/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.2s | 9 | [open](prompts/landing-pages/kiln-commerce-drop/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/kiln-commerce-drop/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 632ms | 63s | 1 | [open](prompts/landing-pages/kiln-commerce-drop/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Knife Edge Facet Refraction

A premium kitchen knife landing page where the hero is a razor-thin blade edge catching and refracting light in a dark void.

**Status:** polished · `knife` `steel` `sharp` `light` `reflection` `minimal` `silver` `black` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/knife-edge-facet-refraction/prompt.md) · [extended](prompts/landing-pages/knife-edge-facet-refraction/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/knife-edge-facet-refraction/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 629s | 6 | [open](prompts/landing-pages/knife-edge-facet-refraction/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/knife-edge-facet-refraction/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 691ms | 186s | 4 | [open](prompts/landing-pages/knife-edge-facet-refraction/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Knife & Grit Surface

Landing page for 'Edge & Stone', a knife sharpening and blade care brand. Focuses on the tactile experience of steel and stone with high-contrast macro photography and sharp geometry.

**Status:** polished · `knife` `steel` `sharpening` `stone` `sharp` `craft` `monochrome` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/knife-grit-surface/prompt.md) · [extended](prompts/landing-pages/knife-grit-surface/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/knife-grit-surface/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.2s | 8 | [open](prompts/landing-pages/knife-grit-surface/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/knife-grit-surface/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 263s | 3 | [open](prompts/landing-pages/knife-grit-surface/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ledger Blueprint Reconciliation

A landing page for \\\\"VeriLedger,\\\\" an audit software platform, using blueprint grid lines, checkmark animations, and a clean, white-paper aesthetic to convey financial transparency.

**Status:** polished · `ledger` `blueprint` `accounting` `trust` `grid` `technical` `audit` `clarity` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/ledger-blueprint-reconciliation/prompt.md) · [extended](prompts/landing-pages/ledger-blueprint-reconciliation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/ledger-blueprint-reconciliation/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.8s | 6 | [open](prompts/landing-pages/ledger-blueprint-reconciliation/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/ledger-blueprint-reconciliation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 652ms | 176s | 4 | [open](prompts/landing-pages/ledger-blueprint-reconciliation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ledger Punch Card Holes

A landing page for 'Punch Logic', a data processing service, using the visual metaphor of a vintage punch card, where data is represented by holes and perforations.

**Status:** polished · `punch-card` `mainframe` `retro-tech` `data` `perforation` `monochrome` `industrial` `grid` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/ledger-punch-card-holes/prompt.md) · [extended](prompts/landing-pages/ledger-punch-card-holes/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/ledger-punch-card-holes/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 3.0s | 591s | 9 | [open](prompts/landing-pages/ledger-punch-card-holes/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/ledger-punch-card-holes/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 715ms | 161s | 8 | [open](prompts/landing-pages/ledger-punch-card-holes/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ledger Rule Alignment

A financial transparency landing page where content elements snap into a visible ruled ledger grid, emphasizing precision, balance, and the physical act of recording data in accounting books.

**Status:** polished · `ledger` `accounting` `grid` `alignment` `finance` `precision` `paper` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/ledger-rule-alignment/prompt.md) · [extended](prompts/landing-pages/ledger-rule-alignment/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/ledger-rule-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.8s | 448s | 8 | [open](prompts/landing-pages/ledger-rule-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/ledger-rule-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 714ms | 131s | 7 | [open](prompts/landing-pages/ledger-rule-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Letterpress Ink Bite Tactility

A landing page for 'Press & Bite' print studio. Simulates the physical depth of letterpress printing with shadows, highlights, and heavy serif type on textured cotton paper.

**Status:** polished · `letterpress` `emboss` `deboss` `tactile` `serif` `paper` `craft` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/letterpress-ink-bite-tactility/prompt.md) · [extended](prompts/landing-pages/letterpress-ink-bite-tactility/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/letterpress-ink-bite-tactility/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 187ms | 462s | 6 | [open](prompts/landing-pages/letterpress-ink-bite-tactility/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/letterpress-ink-bite-tactility/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 596ms | 240s | 2 | [open](prompts/landing-pages/letterpress-ink-bite-tactility/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Load Bearing Structure

An engineering firm landing page using blueprint aesthetics, visible grid systems, and annotated technical diagrams.

**Status:** polished · `construction` `engineering` `blueprint` `grid` `technical` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/load-bearing-structure/prompt.md) · [extended](prompts/landing-pages/load-bearing-structure/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/load-bearing-structure/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.3s | 9 | [open](prompts/landing-pages/load-bearing-structure/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/load-bearing-structure/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 666ms | 317s | 4 | [open](prompts/landing-pages/load-bearing-structure/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Lunar Cycle Bloom Calendar

A landing page for 'Selene & Stem', a rare seed bank, using an interactive lunar calendar where night-blooming flowers open in sync with real-time moon phases against a deep indigo sky.

**Status:** polished · `botanical` `lunar-phase` `time-lapse` `nocturnal-flora` `data-viz` `romantic-dark` `slow-motion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/lunar-cycle-bloom-calendar/prompt.md) · [extended](prompts/landing-pages/lunar-cycle-bloom-calendar/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/lunar-cycle-bloom-calendar/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 544s | 6 | [open](prompts/landing-pages/lunar-cycle-bloom-calendar/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/lunar-cycle-bloom-calendar/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 717ms | 228s | 1 | [open](prompts/landing-pages/lunar-cycle-bloom-calendar/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Microfiche Scan Archive

A landing page for \\\\"MicroSearch,\\\\" a digital archive service, using a high-contrast black-and-white aesthetic with scanline effects, search bars that mimic microfiche readers, and a sense of discovery.

**Status:** polished · `microfiche` `retro-tech` `library` `scanline` `high-contrast` `search` `noir` `access` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/microfiche-scan-archive/prompt.md) · [extended](prompts/landing-pages/microfiche-scan-archive/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/microfiche-scan-archive/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.0s | 9 | [open](prompts/landing-pages/microfiche-scan-archive/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/microfiche-scan-archive/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 634ms | 216s | 6 | [open](prompts/landing-pages/microfiche-scan-archive/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Microfilm Focus Reader

An archival document viewer where text and images are initially blurred, requiring users to 'adjust the focus' via scroll or drag interactions to reveal sharp, legible content, mimicking a physical microfilm reader.

**Status:** polished · `microfilm` `archive` `focus` `blurriness` `scanline` `retro-tech` `discovery` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/microfilm-focus-reader/prompt.md) · [extended](prompts/landing-pages/microfilm-focus-reader/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/microfilm-focus-reader/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 3.6s | 328s | 8 | [open](prompts/landing-pages/microfilm-focus-reader/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/microfilm-focus-reader/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 711ms | 150s | 5 | [open](prompts/landing-pages/microfilm-focus-reader/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Microfilm Splice Reel

A landing page for 'Splice Studio', a data migration service, visualizing old records as a filmstrip that is physically spliced together, using high-contrast monochrome and mechanical precision.

**Status:** polished · `microfilm` `splice` `reel` `filmstrip` `archive` `monochrome` `mechanical` `precision` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/microfilm-splice-reel/prompt.md) · [extended](prompts/landing-pages/microfilm-splice-reel/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/microfilm-splice-reel/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 3.0s | 587s | 8 | [open](prompts/landing-pages/microfilm-splice-reel/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/microfilm-splice-reel/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 734ms | 100s | 5 | [open](prompts/landing-pages/microfilm-splice-reel/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mirage Fabric Studio

A landing page for 'Mirage Fabric Studio', a luxury textile designer. Uses heat-haze effects, flowing fabric animations, and a palette of sand, sun-bleached white, and deep shadow to evoke desert fashion.

**Status:** polished · `textile` `fashion` `desert` `minimal` `texture` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/mirage-fabric-studio/prompt.md) · [extended](prompts/landing-pages/mirage-fabric-studio/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/mirage-fabric-studio/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.7s | 8 | [open](prompts/landing-pages/mirage-fabric-studio/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/mirage-fabric-studio/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 606ms | 249s | 2 | [open](prompts/landing-pages/mirage-fabric-studio/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mixology Ice Sphere Geometry

A cocktail bar landing page focused on the precision of ice. Features clear, geometric shapes, frost textures, and a cool, blue-toned palette that conveys clarity and chill.

**Status:** polished · `cocktails` `ice` `geometry` `sphere` `bar` `chilled` `clarity` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/mixology-ice-sphere-geometry/prompt.md) · [extended](prompts/landing-pages/mixology-ice-sphere-geometry/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/mixology-ice-sphere-geometry/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.4s | 481s | 8 | [open](prompts/landing-pages/mixology-ice-sphere-geometry/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/mixology-ice-sphere-geometry/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 636ms | 230s | 5 | [open](prompts/landing-pages/mixology-ice-sphere-geometry/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mycelium Network Glow Map

A landing page for 'RhizoNet', a bio-computing infrastructure startup. Features a live, glowing mycelial network visualization where nodes pulse with data, mimicking fungal communication in a dark, damp aesthetic.

**Status:** polished · `mycelium` `networking` `bioluminescence` `underground` `tech` `fungal` `data-flow` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/mycelium-network-glow-map/prompt.md) · [extended](prompts/landing-pages/mycelium-network-glow-map/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/mycelium-network-glow-map/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 433s | 8 | [open](prompts/landing-pages/mycelium-network-glow-map/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/mycelium-network-glow-map/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 157s | 4 | [open](prompts/landing-pages/mycelium-network-glow-map/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Noodle Hydrocolloid Shear

A premium pasta kitchen landing page where the hero visualizes dough hydration through slow-motion fluid shear and steel extrusion lines.

**Status:** polished · `pasta` `viscosity` `chef-precision` `fluid-dynamics` `steel` `linen` `white` `motion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/noodle-hydrocolloid-shear/prompt.md) · [extended](prompts/landing-pages/noodle-hydrocolloid-shear/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/noodle-hydrocolloid-shear/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 3.3s | 818s | 8 | [open](prompts/landing-pages/noodle-hydrocolloid-shear/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/noodle-hydrocolloid-shear/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 752ms | 117s | 5 | [open](prompts/landing-pages/noodle-hydrocolloid-shear/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Northline Fintech Clarity

Trust-forward fintech landing: crisp north-light atmosphere, brand-led hero, one clarity promise — no purple glow, no dashboard soup.

**Status:** draft · `fintech` `clarity` `light` `trust` `saas`

[prompt](prompts/landing-pages/northline-fintech-clarity/prompt.md) · [extended](prompts/landing-pages/northline-fintech-clarity/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/northline-fintech-clarity/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 4.3s | 9 | [open](prompts/landing-pages/northline-fintech-clarity/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/northline-fintech-clarity/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 610ms | 147s | 1 | [open](prompts/landing-pages/northline-fintech-clarity/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Nylon Gear Tolerance

A landing page for 'Polymer & Pitch', a supplier of precision nylon gears. The hero shows a close-up of gear teeth with a tolerance map overlay, emphasizing smooth, quiet operation.

**Status:** polished · `nylon` `gears` `tolerance` `manufacturing` `precision` `soft-machine` `engineering` `calm` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/nylon-gear-tolerance-map/prompt.md) · [extended](prompts/landing-pages/nylon-gear-tolerance-map/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/nylon-gear-tolerance-map/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 496s | 8 | [open](prompts/landing-pages/nylon-gear-tolerance-map/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/nylon-gear-tolerance-map/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 688ms | 137s | 5 | [open](prompts/landing-pages/nylon-gear-tolerance-map/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Oxidized Copper Roofing

Landing page for Verdigris Architects, featuring matte oxidized copper textures, slow weathering animations, and architectural precision.

**Status:** polished · `architecture` `patina` `verdigris` `weathering` `matte` `roofing` `metal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/oxidized-copper-roofing-matte/prompt.md) · [extended](prompts/landing-pages/oxidized-copper-roofing-matte/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/oxidized-copper-roofing-matte/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.1s | 594s | 9 | [open](prompts/landing-pages/oxidized-copper-roofing-matte/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/oxidized-copper-roofing-matte/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 153ms | 250s | 4 | [open](prompts/landing-pages/oxidized-copper-roofing-matte/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Porcelain Siphon Tea Set

A landing page for 'Kettle & Kiln', a luxury porcelain tea set, featuring a central interactive siphon mechanism where clicking 'brew' animates water rising into the upper chamber, turning translucent white to amber.

**Status:** polished · `porcelain` `tea` `siphon` `glass` `translucent` `soft-machine` `minimalist` `warm-neutral` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/porcelain-siphon-tea-set/prompt.md) · [extended](prompts/landing-pages/porcelain-siphon-tea-set/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/porcelain-siphon-tea-set/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.0s | 302s | 8 | [open](prompts/landing-pages/porcelain-siphon-tea-set/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/porcelain-siphon-tea-set/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 186s | 1 | [open](prompts/landing-pages/porcelain-siphon-tea-set/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### PulseLane Urban Mobility

A city mobility landing page for PulseLane, featuring animated route paths, kinetic type, and a high-contrast asphalt palette.

**Status:** draft · `urban` `transit` `maps` `motion` `landing`

[prompt](prompts/landing-pages/pulselane-urban-mobility/prompt.md) · [extended](prompts/landing-pages/pulselane-urban-mobility/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/pulselane-urban-mobility/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.7s | 9 | [open](prompts/landing-pages/pulselane-urban-mobility/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/pulselane-urban-mobility/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 482ms | 223s | 3 | [open](prompts/landing-pages/pulselane-urban-mobility/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Radio Scan Archive

A landing page for 'ScanArchive', a digital radio signal archive, using CRT scanlines, tuning dials, and 'Signal Found' status indicators in a retro-utility style.

**Status:** polished · `radio` `archive` `signal` `warning` `monospace` `retro` `ui` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/radio-scan-archive/prompt.md) · [extended](prompts/landing-pages/radio-scan-archive/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/radio-scan-archive/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.5s | 8 | [open](prompts/landing-pages/radio-scan-archive/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/radio-scan-archive/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 648ms | 198s | 8 | [open](prompts/landing-pages/radio-scan-archive/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### SwitchPoint: Mechanical Rail Lock Interface

Full-bleed macro of a steel rail switch. Drag a heavy lever to physically shift rails into a locked position with magnetic resistance, revealing route data in a tactile industrial interface.

**Status:** polished · `landing-page` `railway` `industrial-safety` `interactive` `monochrome` `heavy-ui` `physics` `html5` `css3` `js` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/rail-switch-mechanical-lock/prompt.md) · [extended](prompts/landing-pages/rail-switch-mechanical-lock/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/rail-switch-mechanical-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 160ms | 172s | 4 | [open](prompts/landing-pages/rail-switch-mechanical-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/rail-switch-mechanical-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 195s | 6 | [open](prompts/landing-pages/rail-switch-mechanical-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ramen Broth Turbidity Scale

A landing page for 'Tonkotsu & Time', a premium instant ramen brand, visualizing broth richness through opacity gradients and slow-motion emulsion dynamics.

**Status:** polished · `ramen` `broth` `turbidity` `opacity` `chef-precision` `warmth` `depth` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/ramen-broth-turbidity-scale/prompt.md) · [extended](prompts/landing-pages/ramen-broth-turbidity-scale/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/ramen-broth-turbidity-scale/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 518s | 6 | [open](prompts/landing-pages/ramen-broth-turbidity-scale/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/ramen-broth-turbidity-scale/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 729ms | 254s | 3 | [open](prompts/landing-pages/ramen-broth-turbidity-scale/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Risograph Overprint Archive

A landing page for 'Fluoro Press' zine archive. Features authentic Riso overprint effects (fluorescent pink & blue), paper grain textures, and slight registration misalignment.

**Status:** polished · `risograph` `overprint` `print-shop` `fluorescent` `paper-grain` `zine` `offset` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/risograph-overprint-archive/prompt.md) · [extended](prompts/landing-pages/risograph-overprint-archive/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/risograph-overprint-archive/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 458s | 6 | [open](prompts/landing-pages/risograph-overprint-archive/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/risograph-overprint-archive/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 659ms | 325s | 1 | [open](prompts/landing-pages/risograph-overprint-archive/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Silicone Sealant Cure

A landing page for 'Seal & Set', a high-performance industrial adhesive brand. The hero visualizes the chemical cure process of silicone, transitioning from glossy liquid to matte solid rubber.

**Status:** polished · `silicone` `curing` `industrial-design` `material-science` `soft-touch` `calm-tech` `manufacturing` `time` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/silicone-sealant-cure-timer/prompt.md) · [extended](prompts/landing-pages/silicone-sealant-cure-timer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/silicone-sealant-cure-timer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 473s | 6 | [open](prompts/landing-pages/silicone-sealant-cure-timer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/silicone-sealant-cure-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 703ms | 218s | 2 | [open](prompts/landing-pages/silicone-sealant-cure-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Solaris Energy Dune

A landing page for Solaris Energy, a desert-focused solar power startup, using dune-like curves, bright solar-yellow accents, and data-driven visuals against a bone-white background.

**Status:** draft · `energy` `solar` `dune` `tech` `sustainable` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/solaris-energy-dune/prompt.md) · [extended](prompts/landing-pages/solaris-energy-dune/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 329s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/solaris-energy-dune/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 670ms | 247s | 2 | [open](prompts/landing-pages/solaris-energy-dune/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sous-Vide Precision Lab

Landing page for 'Vapor & Steel', a sous-vide equipment brand. Features vacuum-sealed aesthetics, digital temperature overlays, and a sterile, high-tech kitchen atmosphere.

**Status:** polished · `culinary` `science` `sous-vide` `lab-glass` `precision` `chef-tools` `cyan` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/sous-vide-precision-lab/prompt.md) · [extended](prompts/landing-pages/sous-vide-precision-lab/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/sous-vide-precision-lab/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.7s | 8 | [open](prompts/landing-pages/sous-vide-precision-lab/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/sous-vide-precision-lab/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 722ms | 247s | 5 | [open](prompts/landing-pages/sous-vide-precision-lab/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Spice Mill Grind Torque

A landing page for 'Torque & Spice', a high-end electric spice grinder. The hero features a 3D-style grinder that rotates as you scroll. Ground spice particles fall and form text. Dark, metallic, aromatic.

**Status:** polished · `spices` `grinder` `torque` `rotation` `aroma` `dark` `industrial` `kitchen` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/spice-mill-grind-torque/prompt.md) · [extended](prompts/landing-pages/spice-mill-grind-torque/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/spice-mill-grind-torque/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 584s | 8 | [open](prompts/landing-pages/spice-mill-grind-torque/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/spice-mill-grind-torque/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 660ms | 170s | 1 | [open](prompts/landing-pages/spice-mill-grind-torque/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Steam Circuit Kitchen

Landing page for 'Circuit & Steam', a modern steamboat restaurant. Merges traditional steam imagery with digital circuit board motifs, creating a 'network of heat' aesthetic.

**Status:** polished · `steam` `steamboat` `circuit` `digital` `hot` `minimal` `red` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/steam-circuit-kitchen/prompt.md) · [extended](prompts/landing-pages/steam-circuit-kitchen/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/steam-circuit-kitchen/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.5s | 9 | [open](prompts/landing-pages/steam-circuit-kitchen/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/steam-circuit-kitchen/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 640ms | 252s | 6 | [open](prompts/landing-pages/steam-circuit-kitchen/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Structural Load Report

A landing page for 'LoadSafe', a structural monitoring service, using blueprint grids, load-bearing warnings, and 'Approved' stamp aesthetics in a technical utility style.

**Status:** polished · `engineering` `warning` `infrastructure` `monospace` `stamps` `data` `utility` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/structural-load-report/prompt.md) · [extended](prompts/landing-pages/structural-load-report/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/structural-load-report/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.3s | 9 | [open](prompts/landing-pages/structural-load-report/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/structural-load-report/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 604ms | 262s | 6 | [open](prompts/landing-pages/structural-load-report/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sushi Neta Ice Crystal Matrix

A premium fish supplier landing page where products are encased in a digital ice-crystal matrix, emphasizing temperature control and freshness.

**Status:** polished · `sushi` `fish` `ice` `preservation` `blue` `transparent` `luxury` `minimal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/sushi-neta-ice-crystal-matrix/prompt.md) · [extended](prompts/landing-pages/sushi-neta-ice-crystal-matrix/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/sushi-neta-ice-crystal-matrix/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.8s | 552s | 8 | [open](prompts/landing-pages/sushi-neta-ice-crystal-matrix/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/sushi-neta-ice-crystal-matrix/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 743ms | 145s | 2 | [open](prompts/landing-pages/sushi-neta-ice-crystal-matrix/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Swim Lane Caustics Flow

An aquatic sports landing page featuring animated caustic light patterns on the 'floor' of the browser, with content floating gently as if submerged.

**Status:** polished · `swimming` `water` `blue` `caustics` `fluid` `underwater` `calm` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/swim-lane-caustics-flow/prompt.md) · [extended](prompts/landing-pages/swim-lane-caustics-flow/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/swim-lane-caustics-flow/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 371ms | 275s | 6 | [open](prompts/landing-pages/swim-lane-caustics-flow/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/swim-lane-caustics-flow/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 668ms | 239s | 4 | [open](prompts/landing-pages/swim-lane-caustics-flow/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Swiss Poster Grid Reconstruction

A landing page for 'Grid Theory' design studio. Strict adherence to International Typographic Style with red accents, asymmetric grids, and geometric abstraction.

**Status:** polished · `swiss-design` `international-style` `grid-system` `helvetica` `poster` `geometry` `monochrome` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/swiss-poster-grid-reconstruction/prompt.md) · [extended](prompts/landing-pages/swiss-poster-grid-reconstruction/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | — | — | — | — | — | — | — | — | — |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | — | — | — | — | — | — | — | — | — |

---

### Terra Forma Adobe

A landing page for Terra Forma, an adobe-brick architectural studio, using raw material textures, warm earth tones, and stark, geometric layouts inspired by desert vernacular.

**Status:** polished · `architecture` `adobe` `sustainable` `earthy` `minimal` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/terra-forma-adobe/prompt.md) · [extended](prompts/landing-pages/terra-forma-adobe/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/terra-forma-adobe/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.1s | 9 | [open](prompts/landing-pages/terra-forma-adobe/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/terra-forma-adobe/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 647ms | 335s | 2 | [open](prompts/landing-pages/terra-forma-adobe/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Tidal Studio Hero

Full-bleed coastal agency hero: brand-first, tide-line motion, no cards — only type, CTA, and water as the visual plane.

**Status:** polished · `agency` `hero` `ocean` `editorial` `motion`

[prompt](prompts/landing-pages/tidal-studio-hero/prompt.md) · [extended](prompts/landing-pages/tidal-studio-hero/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/tidal-studio-hero/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.9s | 8 | [open](prompts/landing-pages/tidal-studio-hero/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/tidal-studio-hero/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 622ms | 77s | 1 | [open](prompts/landing-pages/tidal-studio-hero/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Track Lane Split Timing

A sprint analytics landing page where scrolling triggers a photo-finish line sweep, revealing split times and velocity data in stark red-and-white high contrast.

**Status:** polished · `athletics` `sprinting` `photo-finish` `red` `white` `speed` `analysis` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/track-lane-split-timing/prompt.md) · [extended](prompts/landing-pages/track-lane-split-timing/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/track-lane-split-timing/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 315ms | 255s | 8 | [open](prompts/landing-pages/track-lane-split-timing/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/track-lane-split-timing/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 723ms | 274s | 1 | [open](prompts/landing-pages/track-lane-split-timing/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Vacuum-Form Blister

A landing page for 'Form & Void', a custom vacuum-forming manufacturer. The hero uses layered SVGs to simulate the depth and transparency of vacuum-formed plastic packaging.

**Status:** polished · `vacuum-forming` `packaging` `industrial` `transparency` `depth` `manufacturing` `clean` `product` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/vacuum-form-plastic-blister/prompt.md) · [extended](prompts/landing-pages/vacuum-form-plastic-blister/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/vacuum-form-plastic-blister/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 539s | 8 | [open](prompts/landing-pages/vacuum-form-plastic-blister/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/vacuum-form-plastic-blister/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 765ms | 244s | 5 | [open](prompts/landing-pages/vacuum-form-plastic-blister/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Vault Archive Stamp

A digital archive landing page featuring rubber-stamp aesthetics, paper-textured backgrounds, and stamped verification badges.

**Status:** polished · `archive` `document` `stamp` `bureaucracy` `retro-modern` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/vault-archive-stamp/prompt.md) · [extended](prompts/landing-pages/vault-archive-stamp/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/vault-archive-stamp/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.1s | 9 | [open](prompts/landing-pages/vault-archive-stamp/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/vault-archive-stamp/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 795ms | 172s | 4 | [open](prompts/landing-pages/vault-archive-stamp/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Vellum Scribe Marginalia

A landing page for 'Ink & Vellum', a high-end calligraphy service, featuring handwritten marginalia that annotates the main text, warm parchment tones, and static, dignified typography.

**Status:** draft · `vellum` `handwriting` `marginalia` `manuscript` `annotation` `warm-neutral` `serif` `static` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/vellum-scribe-marginalia/prompt.md) · [extended](prompts/landing-pages/vellum-scribe-marginalia/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 172ms | 136s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/vellum-scribe-marginalia/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 734ms | 146s | 1 | [open](prompts/landing-pages/vellum-scribe-marginalia/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Velour Cinema Poster

A movie release landing page for 'Velour', a noir film. The hero is a dynamic poster where title text interacts with light beams and shadows.

**Status:** polished · `cinema` `film` `poster` `noir` `kinetic-type` `landing` · brief by `qwen3.8-flash-next`

[prompt](prompts/landing-pages/velour-cinema-poster/prompt.md) · [extended](prompts/landing-pages/velour-cinema-poster/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/velour-cinema-poster/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.6s | 9 | [open](prompts/landing-pages/velour-cinema-poster/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/velour-cinema-poster/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 894ms | 130s | 1 | [open](prompts/landing-pages/velour-cinema-poster/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Woven Copper Heat Exchanger

A landing page for 'WeaveWorks', a heat exchanger manufacturer. The hero is a complex, animated SVG of woven copper pipes that pulse with heat (orange glow) and tighten/loosen to demonstrate efficiency.

**Status:** draft · `copper` `weave` `heat` `engineering` `textile` `industrial` `warm` `complex-geometry` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/woven-copper-heat-exchanger/prompt.md) · [extended](prompts/landing-pages/woven-copper-heat-exchanger/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 284ms | 295s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/woven-copper-heat-exchanger/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 247s | 3 | [open](prompts/landing-pages/woven-copper-heat-exchanger/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Woven Rattan Lattice

Landing page for 'Loom & Light', a furniture brand. Uses complex SVG weaving patterns that reveal content through interlaced strands, playing with light and shadow.

**Status:** polished · `rattan` `weaving` `basketry` `pattern` `light` `shadow` `organic` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/landing-pages/woven-rattan-lattice/prompt.md) · [extended](prompts/landing-pages/woven-rattan-lattice/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/landing-pages/woven-rattan-lattice/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 371ms | 470s | 6 | [open](prompts/landing-pages/woven-rattan-lattice/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/landing-pages/woven-rattan-lattice/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 787ms | 214s | 2 | [open](prompts/landing-pages/woven-rattan-lattice/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Animations

### Aluminum Knob Torque

A brushed anodized aluminum knob rotates with weighted inertia and magnetic detents, providing visual feedback of torque and resistance.

**Status:** polished · `soft-machine` `anodized-aluminum` `interaction` `spring-damping` `ui-control` `industrial-design` `minimal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/aluminum-knob-torque/prompt.md) · [extended](prompts/animations/aluminum-knob-torque/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/aluminum-knob-torque/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.4s | 234s | 9 | [open](prompts/animations/aluminum-knob-torque/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/aluminum-knob-torque/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 146s | 8 | [open](prompts/animations/aluminum-knob-torque/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Aquamarine Silk Drape Tide

Weighted aquamarine silk ripples like gentle water, catching refracted light to reveal typography through subsurface scattering.

**Status:** polished · `aquatic-depth` `silk-texture` `cloth-sim` `saline-palette` `liquid-motion` `quiet-luxury` `refraction` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/aquamarine-silk-drape-tide/prompt.md) · [extended](prompts/animations/aquamarine-silk-drape-tide/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/aquamarine-silk-drape-tide/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 186ms | 207s | 2 | [open](prompts/animations/aquamarine-silk-drape-tide/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/aquamarine-silk-drape-tide/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 228s | 1 | [open](prompts/animations/aquamarine-silk-drape-tide/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Asphalt Lane Marking Reveal

A top-down view of a gray asphalt texture where a bright yellow lane marking sprays onto the surface, revealing text as the paint line cuts through grain and imperfections.

**Status:** polished · `infrastructure` `road-safety` `paint-spray` `texture-overlay` `motion-path` `high-vis` `urban` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/asphalt-lane-marking-reveal/prompt.md) · [extended](prompts/animations/asphalt-lane-marking-reveal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/asphalt-lane-marking-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 336ms | 89s | 6 | [open](prompts/animations/asphalt-lane-marking-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/asphalt-lane-marking-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 96s | 5 | [open](prompts/animations/asphalt-lane-marking-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Axiom Foundry Logo Morph

Brand motion for Axiom Foundry morphing a circular monogram into a wordmark with crisp SVG interpolation and metallic light sweep.

**Status:** draft · `logo-morph` `svg-animation` `brand-motion` `path-animation` `identity`

[prompt](prompts/animations/axiom-foundry-logo-morph/prompt.md) · [extended](prompts/animations/axiom-foundry-logo-morph/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/axiom-foundry-logo-morph/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.6s | 8 | [open](prompts/animations/axiom-foundry-logo-morph/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/axiom-foundry-logo-morph/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 462ms | 119s | 2 | [open](prompts/animations/axiom-foundry-logo-morph/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Basalt Column Cooling

A top-down view of molten basalt cooling into hexagonal columns, with thermal cracks propagating through stone under harsh desert light.

**Status:** polished · `geology` `cooling-cracks` `arid-minimal` `columnar-jointing` `thermal` `stone-texture` `slow-motion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/basalt-column-cooling/prompt.md) · [extended](prompts/animations/basalt-column-cooling/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/basalt-column-cooling/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 412s | 6 | [open](prompts/animations/basalt-column-cooling/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/basalt-column-cooling/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 972ms | 167s | 5 | [open](prompts/animations/basalt-column-cooling/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Bone Dust Spiral

Microscopic bone-white dust particles caught in a thermal updraft, spiraling upward in a dense, tactile column against a blurred dune background.

**Status:** draft · `dust` `particles` `wind` `arid` `micro-detail` `physics` `desert` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/bone-dust-spiral/prompt.md) · [extended](prompts/animations/bone-dust-spiral/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/bone-dust-spiral/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 149s | 6 | [open](prompts/animations/bone-dust-spiral/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/bone-dust-spiral/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 121s | 3 | [open](prompts/animations/bone-dust-spiral/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Brine Evaporation Surface Tension

Macro view of saline solution evaporating. Water recedes, revealing sharp salt crystals forming at the meniscus, emphasizing surface tension and geometric precision.

**Status:** polished · `fluid-sim` `saline` `macro` `surface-tension` `crystal-nucleation` `evaporation` `high-key` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/brine-evaporation-surface-tension/prompt.md) · [extended](prompts/animations/brine-evaporation-surface-tension/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/brine-evaporation-surface-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.4s | 407s | 6 | [open](prompts/animations/brine-evaporation-surface-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/brine-evaporation-surface-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 943ms | 188s | 1 | [open](prompts/animations/brine-evaporation-surface-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Card Catalog Drawer Slide

A wooden library card catalog drawer slides out smoothly. Inside, hundreds of index cards are visible, slightly fanned. A single card glows faintly, indicating the active record, before the drawer slides back shut.

**Status:** polished · `library-science` `drawer` `indexing` `wood-grain` `mechanical` `loop` `archival` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/card-catalog-drawer-slide/prompt.md) · [extended](prompts/animations/card-catalog-drawer-slide/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/card-catalog-drawer-slide/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 295s | 6 | [open](prompts/animations/card-catalog-drawer-slide/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/card-catalog-drawer-slide/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 638ms | 144s | 3 | [open](prompts/animations/card-catalog-drawer-slide/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Caustic Light Refraction Tile

Sunlight filtering through rippling water casts dancing caustic patterns on a tiled pool floor. Seamless loop of light and shadow, evoking cool, submerged calm.

**Status:** draft · `caustics` `water-surface` `light-play` `ambient` `refraction` `tileable` `calm` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/caustic-light-refraction-tile/prompt.md) · [extended](prompts/animations/caustic-light-refraction-tile/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 332ms | 262s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/caustic-light-refraction-tile/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 523ms | 102s | 7 | [open](prompts/animations/caustic-light-refraction-tile/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Concrete Pour Vibration Settle

Grey wet concrete slurry settles into a wooden form, with vibrating rebar rods expelling air bubbles until the surface transforms into a smooth, hardened slab.

**Status:** polished · `fluid-solid` `construction` `aggregate` `texture-transition` `physics-sim` `raw-material` `structural-integrity` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/concrete-pour-vibration-settle/prompt.md) · [extended](prompts/animations/concrete-pour-vibration-settle/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/concrete-pour-vibration-settle/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 429s | 9 | [open](prompts/animations/concrete-pour-vibration-settle/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/concrete-pour-vibration-settle/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 669ms | 140s | 5 | [open](prompts/animations/concrete-pour-vibration-settle/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Conveyor Belt Hazard Stripe

A rhythmic, seamless loop of black rubber conveyor belt moving diagonally, interrupted by a bright yellow hazard stripe that passes over a fixed scanner gate.

**Status:** polished · `logistics` `motion-loop` `industrial-safety` `yellow-black` `rhythm` `mechanical` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/conveyor-belt-hazard-stripe/prompt.md) · [extended](prompts/animations/conveyor-belt-hazard-stripe/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/conveyor-belt-hazard-stripe/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 3.1s | 304s | 8 | [open](prompts/animations/conveyor-belt-hazard-stripe/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/conveyor-belt-hazard-stripe/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 676ms | 135s | 5 | [open](prompts/animations/conveyor-belt-hazard-stripe/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Conveyor Gate Scan Sync

A rhythmic animation of a green laser scan line moving over a package barcode, triggering a digital status update. Features precise timing, mechanical shutter sounds, and a clean utility UI.

**Status:** polished · `logistics` `barcode` `scanning-line` `mechanical-timing` `industrial-green` `monospace` `data-feed` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/conveyor-gate-scan-sync/prompt.md) · [extended](prompts/animations/conveyor-gate-scan-sync/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/conveyor-gate-scan-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.0s | 320s | 8 | [open](prompts/animations/conveyor-gate-scan-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/conveyor-gate-scan-sync/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 129s | 5 | [open](prompts/animations/conveyor-gate-scan-sync/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cutout Collage Layer Shift

A dynamic composition of torn and cut paper layers sliding past each other in a Z-axis parallax, revealing hidden text and imagery beneath with the crispness of scissors and glue.

**Status:** polished · `collage` `paper-cut` `layering` `editorial` `dada` `parallax` `sharp-edge` `hand-crafted` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/cutout-collage-layer-shift/prompt.md) · [extended](prompts/animations/cutout-collage-layer-shift/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/cutout-collage-layer-shift/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 273s | 6 | [open](prompts/animations/cutout-collage-layer-shift/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/cutout-collage-layer-shift/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 685ms | 137s | 1 | [open](prompts/animations/cutout-collage-layer-shift/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Deep Sea Siphonophore Pulse

A translucent siphonophore bell expands and contracts in the crushing dark, emitting rhythmic pulses of cold blue bioluminescence that ripple through saline fluid.

**Status:** polished · `bioluminescence` `fluid-dynamics` `abyssal` `jellyfish` `slow-motion` `pressure` `dark-mode` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/deep-sea-siphonophore-pulse/prompt.md) · [extended](prompts/animations/deep-sea-siphonophore-pulse/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/deep-sea-siphonophore-pulse/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 204s | 8 | [open](prompts/animations/deep-sea-siphonophore-pulse/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 130s | — | — |

---

### Dewey Decimal Orbit

Numerical classification codes orbit a central void in concentric rings, representing the hierarchical structure of knowledge. Hovering a ring expands its metadata in a clean, north-light interface.

**Status:** draft · `classification` `library` `orbit` `data-viz` `minimalist` `archival` `interaction` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/dewey-decimal-orbit/prompt.md) · [extended](prompts/animations/dewey-decimal-orbit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 374ms | 93s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/dewey-decimal-orbit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 650ms | 125s | 1 | [open](prompts/animations/dewey-decimal-orbit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Dust Devil Shadow Play

A minimalist composition where the shadow of a passing dust devil stretches and distorts across a flat, bone-white desert floor.

**Status:** draft · `wind` `shadow` `arid-minimal` `dust-devil` `negative-space` `motion-blur` `desert` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/dust-devil-shadow-play/prompt.md) · [extended](prompts/animations/dust-devil-shadow-play/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 377ms | 292s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/dust-devil-shadow-play/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 659ms | 125s | 2 | [open](prompts/animations/dust-devil-shadow-play/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Emergency Stop Circuit Break

A heavy-duty red mushroom-head emergency stop button depresses with weighted resistance, snapping internal copper contacts apart to cut power.

**Status:** polished · `safety-protocol` `electrical` `hazard` `mechanical-switch` `status-change` `industrial-ui` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/emergency-stop-circuit-break/prompt.md) · [extended](prompts/animations/emergency-stop-circuit-break/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/emergency-stop-circuit-break/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.2s | 246s | 8 | [open](prompts/animations/emergency-stop-circuit-break/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/emergency-stop-circuit-break/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 847ms | 192s | 7 | [open](prompts/animations/emergency-stop-circuit-break/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Fibrous Paper Tear

A heavy, textured paper layer tears open to reveal a hidden layer, emphasizing the fibrous, tactile nature of the tear edge.

**Status:** polished · `paper` `tear` `fiber` `stop-motion` `texture` `organic` `reveal` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/fibrous-paper-tear/prompt.md) · [extended](prompts/animations/fibrous-paper-tear/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/fibrous-paper-tear/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.0s | 9 | [open](prompts/animations/fibrous-paper-tear/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/fibrous-paper-tear/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 686ms | 168s | 4 | [open](prompts/animations/fibrous-paper-tear/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Fuse Blowout Arc Break

A macro view of a ceramic fuse wire heating, glowing white-hot, then snapping with a brief, brilliant arc flash before the circuit goes dark and silent.

**Status:** polished · `electrical-safety` `circuit-break` `arc-flash` `thermal-glow` `industrial-hazard` `micro-detail` `status-change` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/fuse-blowout-arc-break/prompt.md) · [extended](prompts/animations/fuse-blowout-arc-break/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/fuse-blowout-arc-break/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 427s | 8 | [open](prompts/animations/fuse-blowout-arc-break/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/fuse-blowout-arc-break/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 717ms | 172s | 4 | [open](prompts/animations/fuse-blowout-arc-break/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Gas Mask Filter Canvas

A top-down macro view of a heavy-duty gas mask filter cartridge, where the fabric mesh ripples slightly as simulated air passes through, showing filtration efficiency.

**Status:** polished · `safety-gear` `textile` `filter` `airflow` `industrial-safety` `macro` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/gas-mask-filter-canvas/prompt.md) · [extended](prompts/animations/gas-mask-filter-canvas/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/gas-mask-filter-canvas/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 391s | 9 | [open](prompts/animations/gas-mask-filter-canvas/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/gas-mask-filter-canvas/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 553ms | 139s | 5 | [open](prompts/animations/gas-mask-filter-canvas/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Gasket Compression Seal

A macro view of a red rubber gasket being compressed between two aluminum plates, showing realistic deformation and the moment of airtight sealing.

**Status:** polished · `soft-machine` `rubber` `sealing` `material-stress` `industrial` `physics` `loop` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/gasket-compression-seal/prompt.md) · [extended](prompts/animations/gasket-compression-seal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/gasket-compression-seal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 436ms | 212s | 6 | [open](prompts/animations/gasket-compression-seal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/gasket-compression-seal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 874ms | 184s | 3 | [open](prompts/animations/gasket-compression-seal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Glass Buoy Fresnel Focus

A rotating glass Fresnel lens buoy distorts the background water texture, focusing light into sharp, readable text as it aligns with the viewer.

**Status:** polished · `aquatic-depth` `optics` `refraction` `maritime` `interaction` `glass-texture` `quiet-luxury` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/glass-buoy-fresnel-focus/prompt.md) · [extended](prompts/animations/glass-buoy-fresnel-focus/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/glass-buoy-fresnel-focus/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 232ms | 274s | 8 | [open](prompts/animations/glass-buoy-fresnel-focus/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/glass-buoy-fresnel-focus/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 670ms | 128s | 6 | [open](prompts/animations/glass-buoy-fresnel-focus/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Glazed Porcelain Crackle

Macro animation of white porcelain cooling, revealing intricate crackle glaze patterns with a shifting subsurface light reflection.

**Status:** draft · `porcelain` `crackle` `glaze` `texture-animation` `ceramic` `macro` `haptic` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/glazed-porcelain-crackle/prompt.md) · [extended](prompts/animations/glazed-porcelain-crackle/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 96s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/glazed-porcelain-crackle/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 670ms | 91s | 1 | [open](prompts/animations/glazed-porcelain-crackle/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Halftone Moiré Scan

Overlapping CMYK halftone dot grids rotate slowly, creating hypnotic moiré interference patterns that resolve into a clear image or text.

**Status:** polished · `halftone` `moir-pattern` `rotational` `optical-art` `print-process` `cyan-magenta-yellow` `raster` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/halftone-moir-scan/prompt.md) · [extended](prompts/animations/halftone-moir-scan/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/halftone-moir-scan/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.8s | 8 | [open](prompts/animations/halftone-moir-scan/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/halftone-moir-scan/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 57s | 1 | [open](prompts/animations/halftone-moir-scan/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Halocline Density Layer

Abstract visualization of ocean haloclines where fresh and salt water mix, visualizing data flow through shifting density bands and refractive boundaries.

**Status:** polished · `aquatic-depth` `fluid-dynamics` `density-stratification` `data-viz` `saline-palette` `ambient` `abstraction` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/halocline-density-layer/prompt.md) · [extended](prompts/animations/halocline-density-layer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/halocline-density-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 309s | 8 | [open](prompts/animations/halocline-density-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/halocline-density-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 658ms | 176s | 5 | [open](prompts/animations/halocline-density-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hammered Copper Pulse

A sheet of hammered copper reacts to invisible forces, rippling with liquid-metal physics and catching warm, industrial light.

**Status:** polished · `copper` `metal` `hammered` `liquid-metal` `physics` `tactile` `industrial` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/hammered-copper-pulse/prompt.md) · [extended](prompts/animations/hammered-copper-pulse/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/hammered-copper-pulse/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.0s | 8 | [open](prompts/animations/hammered-copper-pulse/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 680ms | 137s | — | — |

---

### Hammered Tin Hull

Close-up of soft tin sheet being hammered into a curved hull, showing progressive dents, stretching, and dull metallic sheen.

**Status:** polished · `tin` `metal-forming` `hammering` `soft-metal` `dents` `industrial-craft` `reflective` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/hammered-tin-hull/prompt.md) · [extended](prompts/animations/hammered-tin-hull/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/hammered-tin-hull/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.5s | 9 | [open](prompts/animations/hammered-tin-hull/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 90s | — | — |

---

### Hydraulic Relay Lockout

A macro animation of a red hydraulic safety latch engaging a silver relay, featuring heavy mechanical resistance, a sharp click sound, and a status light switching from amber to solid green.

**Status:** polished · `utility` `safety-protocol` `mechanical-lock` `red-hazard` `industrial-ui` `click-feedback` `monochrome` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/hydraulic-relay-lockout/prompt.md) · [extended](prompts/animations/hydraulic-relay-lockout/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/hydraulic-relay-lockout/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 368s | 9 | [open](prompts/animations/hydraulic-relay-lockout/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/hydraulic-relay-lockout/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 117s | 7 | [open](prompts/animations/hydraulic-relay-lockout/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ink Brush Lifting

The precise moment an ink brush lifts from paper, showing the ink's viscosity, the thread-like strand breaking, and the wet texture of the stroke.

**Status:** polished · `calligraphy` `ink` `paper` `lifting` `viscosity` `traditional-art` `negative-space` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/ink-brush-lifting/prompt.md) · [extended](prompts/animations/ink-brush-lifting/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/ink-brush-lifting/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.8s | 6 | [open](prompts/animations/ink-brush-lifting/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 161ms | 138s | — | — |

---

### Ink Well Precision Drip

A single drop of black ink forms on the tip of a glass dip pen. It hangs, trembling with surface tension, then falls slowly into a white ink well, creating a perfect, slow-radiating ripple that resolves into text.

**Status:** polished · `ink` `fluid-dynamics` `typography` `calligraphy` `viscosity` `north-light` `minimal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/ink-well-precision-drip/prompt.md) · [extended](prompts/animations/ink-well-precision-drip/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/ink-well-precision-drip/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 304s | 8 | [open](prompts/animations/ink-well-precision-drip/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/ink-well-precision-drip/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 639ms | 162s | 3 | [open](prompts/animations/ink-well-precision-drip/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ledger Line Justification

A typographic animation where loose ledger entries snap into perfect justification and alignment, simulating the quiet order of archival indexing under cool north light.

**Status:** polished · `ledger` `justification` `typography` `north-light` `indexing` `motion-typography` `archival` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/ledger-line-justification/prompt.md) · [extended](prompts/animations/ledger-line-justification/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/ledger-line-justification/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 234ms | 176s | 6 | [open](prompts/animations/ledger-line-justification/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/ledger-line-justification/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 593ms | 66s | 2 | [open](prompts/animations/ledger-line-justification/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Letterpress Emboss Deform

Simulating the physical compression of paper under a heavy letterpress block. Text presses into the substrate, creating dynamic shadows and highlights.

**Status:** polished · `letterpress` `deboss` `emboss` `paper-compression` `tactile` `3d-transform` `shadow-play` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/letterpress-emboss-deform/prompt.md) · [extended](prompts/animations/letterpress-emboss-deform/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/letterpress-emboss-deform/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.0s | 9 | [open](prompts/animations/letterpress-emboss-deform/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/letterpress-emboss-deform/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 701ms | 134s | 5 | [open](prompts/animations/letterpress-emboss-deform/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Linen Press Tension

A macro animation of high-thread-count linen being pressed by a clean, white ceramic plate. The fabric compresses, creating soft shadows and revealing the weave.

**Status:** polished · `fabric` `linen` `physics` `texture` `compression` `craft` `soft-body` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/linen-press-tension/prompt.md) · [extended](prompts/animations/linen-press-tension/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/linen-press-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.1s | 8 | [open](prompts/animations/linen-press-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/linen-press-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 671ms | 179s | 3 | [open](prompts/animations/linen-press-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Magnetic Cursor Orbit

Nav labels gently orbit/attract toward the cursor with spring damping — tactile, premium, never gimmicky.

**Status:** draft · `cursor` `magnetic` `microinteraction` `nav` `js`

[prompt](prompts/animations/magnetic-cursor-orbit/prompt.md) · [extended](prompts/animations/magnetic-cursor-orbit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/magnetic-cursor-orbit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.5s | 6 | [open](prompts/animations/magnetic-cursor-orbit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/magnetic-cursor-orbit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 458ms | 132s | 2 | [open](prompts/animations/magnetic-cursor-orbit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Magnetic Ferrofluid Kerning

Black liquid metal letters deform and spike under simulated magnetic attraction, pulling towards a cursor with viscous, organic physics before snapping back into rigid typography.

**Status:** polished · `ferrofluid` `magnetic-type` `organic-deform` `kerning` `dark-mode` `viscosity` `soft-body` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/magnetic-ferrofluid-kerning/prompt.md) · [extended](prompts/animations/magnetic-ferrofluid-kerning/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/magnetic-ferrofluid-kerning/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.1s | 282s | 8 | [open](prompts/animations/magnetic-ferrofluid-kerning/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/magnetic-ferrofluid-kerning/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 798ms | 139s | 3 | [open](prompts/animations/magnetic-ferrofluid-kerning/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Magnetic Nav Rail

Cursor-bound navigation rail for Vector Harbor where items lean, scale, and magnetically dock under the pointer with elastic easing.

**Status:** draft · `magnetic-nav` `cursor-interaction` `navigation` `ui-motion` `web-animation`

[prompt](prompts/animations/magnetic-nav-rail/prompt.md) · [extended](prompts/animations/magnetic-nav-rail/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/magnetic-nav-rail/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 9.1s | 6 | [open](prompts/animations/magnetic-nav-rail/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/magnetic-nav-rail/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 455ms | 175s | 1 | [open](prompts/animations/magnetic-nav-rail/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Microfilm Reel Focus

A UI component that mimics the physical act of focusing a microfilm reader. Text shifts from heavy Gaussian blur to sharp clarity as the user scrolls or interacts, revealing archival records.

**Status:** polished · `microfilm` `focus` `archival` `scan` `blur` `analog-tech` `ui` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/microfilm-reel-focus/prompt.md) · [extended](prompts/animations/microfilm-reel-focus/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/microfilm-reel-focus/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 323s | 9 | [open](prompts/animations/microfilm-reel-focus/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/microfilm-reel-focus/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 753ms | 95s | 7 | [open](prompts/animations/microfilm-reel-focus/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Molten Glass Pour

High-speed slow-motion visualization of molten glass pouring, emphasizing extreme viscosity, light refraction, and thermal glow.

**Status:** polished · `glass` `viscosity` `refraction` `fluid-sim` `transparency` `tactile` `slow-motion` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/molten-glass-pour/prompt.md) · [extended](prompts/animations/molten-glass-pour/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/molten-glass-pour/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.8s | 9 | [open](prompts/animations/molten-glass-pour/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/molten-glass-pour/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 660ms | 112s | 1 | [open](prompts/animations/molten-glass-pour/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Neon Tube Ignition Logic

Words ignite one by one inside bent glass tubes, flickering with electrical hesitation before settling into a stable, warm neon glow along a dark circuit path.

**Status:** polished · `neon-glow` `electrical-ignition` `kinetic-type` `circuit-trace` `dark-ui` `vintage-tech` `signal-flow` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/neon-tube-ignition-logic/prompt.md) · [extended](prompts/animations/neon-tube-ignition-logic/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/neon-tube-ignition-logic/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 349ms | 163s | 8 | [open](prompts/animations/neon-tube-ignition-logic/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/neon-tube-ignition-logic/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 927ms | 140s | 3 | [open](prompts/animations/neon-tube-ignition-logic/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Obsidian Loom Mask Reveal

Scroll-driven mask reveal for Obsidian Loom where woven headline strips unfold from dark ink bands into a high-contrast product story.

**Status:** draft · `mask-reveal` `scroll-reveal` `editorial` `typography` `web-animation`

[prompt](prompts/animations/obsidian-loom-mask-reveal/prompt.md) · [extended](prompts/animations/obsidian-loom-mask-reveal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | — | — | — | — | — | — | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/obsidian-loom-mask-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 440ms | 237s | 3 | [open](prompts/animations/obsidian-loom-mask-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Obsidian Sheer Slice

A block of obsidian fractures along conchoidal lines, revealing razor-sharp edges with high-contrast specular highlights and internal sheen.

**Status:** polished · `volcanic-glass` `fracture` `sharp-edge` `black-sheen` `conchoidal` `macro` `high-contrast` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/obsidian-sheer-slice/prompt.md) · [extended](prompts/animations/obsidian-sheer-slice/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/obsidian-sheer-slice/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.3s | 6 | [open](prompts/animations/obsidian-sheer-slice/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 196ms | 129s | — | — |

---

### Oxidized Brass Tarnish

A time-lapse animation of polished brass tarnishing, where dark verdigris blooms across the surface in organic, liquid-like patterns.

**Status:** polished · `brass` `oxidation` `time-lapse` `material-aging` `surface-tension` `tactile` `patina` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/oxidized-brass-tarnish/prompt.md) · [extended](prompts/animations/oxidized-brass-tarnish/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/oxidized-brass-tarnish/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.8s | 8 | [open](prompts/animations/oxidized-brass-tarnish/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 164ms | 115s | — | — |

---

### Parallax Depth Layers

Three-plane scroll parallax with depth fog — landscape storytelling that stays smooth and reduced-motion safe.

**Status:** draft · `parallax` `scroll` `depth` `landscape` `performance`

[prompt](prompts/animations/parallax-depth-layers/prompt.md) · [extended](prompts/animations/parallax-depth-layers/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/parallax-depth-layers/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.3s | 8 | [open](prompts/animations/parallax-depth-layers/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/parallax-depth-layers/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 637ms | 214s | 8 | [open](prompts/animations/parallax-depth-layers/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Photo Grain Developing Scan

A high-contrast black and white editorial image 'develops' from negative to positive through a moving scanline, accompanied by intense, animated film grain that settles as the image sharpens.

**Status:** polished · `photography` `film-grain` `darkroom` `reveal` `scanline` `monochrome` `editorial` `texture` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/photo-grain-developing-scan/prompt.md) · [extended](prompts/animations/photo-grain-developing-scan/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/photo-grain-developing-scan/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.8s | 290s | 6 | [open](prompts/animations/photo-grain-developing-scan/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/photo-grain-developing-scan/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 696ms | 154s | 5 | [open](prompts/animations/photo-grain-developing-scan/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Porcelain Clasp Click

Two pristine white porcelain lugs rotate and engage with a satisfying, audible 'click', demonstrating the quiet precision of soft-machine mechanics.

**Status:** polished · `soft-machine` `porcelain` `micro-interaction` `ceramic-mechanism` `tactile-audio` `loop` `haptic` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/porcelain-clasp-click/prompt.md) · [extended](prompts/animations/porcelain-clasp-click/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/porcelain-clasp-click/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 276s | 8 | [open](prompts/animations/porcelain-clasp-click/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/porcelain-clasp-click/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 642ms | 112s | 5 | [open](prompts/animations/porcelain-clasp-click/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Pressure Gauge Redline Fluctuation

A brass analog pressure gauge needle trembles and snaps against the redline zone, visualizing system stress and safety protocols with mechanical precision.

**Status:** draft · `analog-gauge` `safety-limit` `needle-physics` `utility-ui` `industrial-monitoring` `haptic-feedback` `status-alert` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/pressure-gauge-redline-fluctuation/prompt.md) · [extended](prompts/animations/pressure-gauge-redline-fluctuation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 201ms | 195s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/pressure-gauge-redline-fluctuation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 173s | 3 | [open](prompts/animations/pressure-gauge-redline-fluctuation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Pressure Relief Valve Vent

A brass industrial pressure relief valve hisses, releasing a jet of white steam into a dark, cold atmosphere, with a gauge needle dropping to safe levels.

**Status:** polished · `steam` `mechanical` `utility` `safety` `thermal` `particle-system` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/pressure-relief-valve-vent/prompt.md) · [extended](prompts/animations/pressure-relief-valve-vent/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/pressure-relief-valve-vent/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 350s | 6 | [open](prompts/animations/pressure-relief-valve-vent/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/pressure-relief-valve-vent/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 777ms | 184s | 2 | [open](prompts/animations/pressure-relief-valve-vent/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Rail Switch Lock Mechanism

A close-up of a heavy iron rail switch lock engaging, showcasing the brutal precision of railway infrastructure with metallic sheen and tactile feedback.

**Status:** polished · `railway` `mechanism` `locking` `industrial-ui` `heavy-metal` `precision` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/rail-switch-lock-mechanism/prompt.md) · [extended](prompts/animations/rail-switch-lock-mechanism/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/rail-switch-lock-mechanism/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.2s | 513s | 8 | [open](prompts/animations/rail-switch-lock-mechanism/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/rail-switch-lock-mechanism/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 592ms | 232s | 5 | [open](prompts/animations/rail-switch-lock-mechanism/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Riso Registration Shift

A continuous loop of two-color screen print shifting in and out of perfect registration, mimicking the tactile imperfection of Riso duplication.

**Status:** polished · `risograph` `print-misalignment` `duotone` `screen-print` `glitch-art` `editorial-print` `loop` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/riso-registration-shift/prompt.md) · [extended](prompts/animations/riso-registration-shift/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/riso-registration-shift/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.1s | 9 | [open](prompts/animations/riso-registration-shift/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/riso-registration-shift/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 83s | 8 | [open](prompts/animations/riso-registration-shift/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Saffron Watercolor Bloom

A macro animation of saffron threads dissolving in clear water, creating intricate red and gold pigment blooms against a sterile white backdrop.

**Status:** polished · `fluid-sim` `spice` `color-theory` `macro` `culinary-art` `diffusion` `high-end` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/saffron-watercolor-bloom/prompt.md) · [extended](prompts/animations/saffron-watercolor-bloom/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/saffron-watercolor-bloom/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.6s | 8 | [open](prompts/animations/saffron-watercolor-bloom/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/saffron-watercolor-bloom/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 203s | 2 | [open](prompts/animations/saffron-watercolor-bloom/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Salt Pan Crystallization

A macro view of salt crystals rapidly forming from evaporating brine in a desert pan, creating sharp geometric spikes and white ridges.

**Status:** draft · `salt` `crystallization` `evaporation` `geometry` `white-desert` `loop` `arid` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/salt-pan-crystallization/prompt.md) · [extended](prompts/animations/salt-pan-crystallization/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/salt-pan-crystallization/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 312ms | 107s | 6 | [open](prompts/animations/salt-pan-crystallization/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/salt-pan-crystallization/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 123s | 2 | [open](prompts/animations/salt-pan-crystallization/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Screen Print Ink Bleed

Heavy serif type printed in thick black ink on rough cotton paper, where the ink slowly bleeds into the fibers, softening the sharp edges of the letters with a tactile, organic diffusion.

**Status:** polished · `screen-print` `ink-bleed` `editorial-print` `typography` `misregistration` `paper-texture` `viscous-fluid` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/screen-print-ink-bleed-typography/prompt.md) · [extended](prompts/animations/screen-print-ink-bleed-typography/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/screen-print-ink-bleed-typography/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 354ms | 166s | 9 | [open](prompts/animations/screen-print-ink-bleed-typography/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/screen-print-ink-bleed-typography/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 693ms | 98s | 3 | [open](prompts/animations/screen-print-ink-bleed-typography/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Shutter Scanline Decode

Text decodes from static noise into sharp clarity via a rolling green scanline, mimicking the refresh rate of an old CRT monitor resolving a signal.

**Status:** polished · `scanline` `monitor-glow` `analog-decode` `kinetic-type` `retro-tech` `noise` `reveal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/shutter-scanline-decode/prompt.md) · [extended](prompts/animations/shutter-scanline-decode/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/shutter-scanline-decode/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 334ms | 289s | 9 | [open](prompts/animations/shutter-scanline-decode/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/shutter-scanline-decode/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 739ms | 127s | 5 | [open](prompts/animations/shutter-scanline-decode/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Staggered Mask Reveal

Editorial headline reveal via line masks and stagger — cinematic entrance without cheap fade templates.

**Status:** draft · `typography` `mask` `scroll` `entrance` `editorial`

[prompt](prompts/animations/staggered-mask-reveal/prompt.md) · [extended](prompts/animations/staggered-mask-reveal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/staggered-mask-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.4s | 8 | [open](prompts/animations/staggered-mask-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/staggered-mask-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 994ms | 76s | 2 | [open](prompts/animations/staggered-mask-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Stainless Brushed Light Sweep

A macro shot of a brushed stainless steel surface where a moving light source reveals the micro-texture and anisotropic reflections of the metal.

**Status:** polished · `metal` `brushed-steel` `lighting` `surface` `minimalist` `industrial` `specular` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/stainless-brushed-light-sweep/prompt.md) · [extended](prompts/animations/stainless-brushed-light-sweep/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/stainless-brushed-light-sweep/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.3s | 6 | [open](prompts/animations/stainless-brushed-light-sweep/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/stainless-brushed-light-sweep/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 148s | 3 | [open](prompts/animations/stainless-brushed-light-sweep/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Substation Warning Flag Drop

A bright orange safety warning flag attached to a utility pole flutters violently in simulated wind, its fabric ripples catching harsh industrial light.

**Status:** polished · `infrastructure` `safety-flag` `wind-physics` `utility` `high-vis` `cloth-sim` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/substation-warning-flag-drop/prompt.md) · [extended](prompts/animations/substation-warning-flag-drop/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/substation-warning-flag-drop/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.4s | 453s | 8 | [open](prompts/animations/substation-warning-flag-drop/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 174ms | 95s | — | — |

---

### Sun-Bleached Rope Tension

A close-up of weathered, sun-bleached hemp rope under static load, highlighting individual frayed fibers and the stress of tension in harsh light.

**Status:** polished · `nautical` `rope-texture` `arid-minimal` `tension` `fiber-detail` `sun-bleached` `static-load` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/sun-bleached-rope-tension/prompt.md) · [extended](prompts/animations/sun-bleached-rope-tension/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/sun-bleached-rope-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 247ms | 333s | 6 | [open](prompts/animations/sun-bleached-rope-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/sun-bleached-rope-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 927ms | 120s | 3 | [open](prompts/animations/sun-bleached-rope-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sun-Cracked Mud Heal

A reverse-animation of sun-baked mud cracking, where the fissures knit themselves back together, smoothing out into wet, pliable earth.

**Status:** draft · `mud` `cracks` `healing` `reverse` `earth` `texture` `arid` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/sun-cracked-mud-heal/prompt.md) · [extended](prompts/animations/sun-cracked-mud-heal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/sun-cracked-mud-heal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 320ms | 138s | 6 | [open](prompts/animations/sun-cracked-mud-heal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/sun-cracked-mud-heal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 174s | 2 | [open](prompts/animations/sun-cracked-mud-heal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Vellum Fold Mechanism

A macro animation of archival vellum folding along pre-scored lines. The paper compresses slightly under the fold, casting soft, precise shadows under cool north light, revealing a hidden layer of text.

**Status:** polished · `archival` `paper-engineering` `fold-animation` `north-light` `trust` `structural` `material` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/animations/vellum-fold-mechanism/prompt.md) · [extended](prompts/animations/vellum-fold-mechanism/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/vellum-fold-mechanism/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 334ms | 205s | 7 | [open](prompts/animations/vellum-fold-mechanism/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/animations/vellum-fold-mechanism/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 964ms | 152s | 3 | [open](prompts/animations/vellum-fold-mechanism/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Woven Reed Flex

A macro animation of woven reed strips bending under tension, showcasing the elasticity and interlocking tension of natural materials.

**Status:** polished · `wicker` `flexibility` `physics` `organic` `macro` `tactile` `structure` · brief by `qwen3.8-flash-next`

[prompt](prompts/animations/woven-reed-flex/prompt.md) · [extended](prompts/animations/woven-reed-flex/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/animations/woven-reed-flex/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.1s | 6 | [open](prompts/animations/woven-reed-flex/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 163ms | 71s | — | — |

---

## Motion Graphics

### The Thermal Lockup

A 6-second technical loop visualizing thermal expansion locking in aerospace joints. Minimalist CAD-style aesthetic with cyan heat accents, strict geometry, and precise typography.

**Status:** polished · `timeline` `explainer` `aerospace` `hard-geometry` `precision` `motion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/aerospace-thermo-structural-lock/prompt.md) · [extended](prompts/motion-graphics/aerospace-thermo-structural-lock/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/aerospace-thermo-structural-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.5s | 156s | 8 | [open](prompts/motion-graphics/aerospace-thermo-structural-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/aerospace-thermo-structural-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 103s | 2 | [open](prompts/motion-graphics/aerospace-thermo-structural-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Aurora Forecast Bloom

Kp index counter spins 0→7 on a broadcast dark field; at Kp=5 an aurora oval SVG blooms from polar ring to mid-latitude via stroke-dashoffset. 8s loop, poster-still at 5.5s.

**Status:** polished · `timeline` `data-story` `space-weather` `broadcast` `aurora` `kp-index` `lower-third` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/aurora-forecast-bloom/prompt.md) · [extended](prompts/motion-graphics/aurora-forecast-bloom/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/aurora-forecast-bloom/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 126s | 3 | [open](prompts/motion-graphics/aurora-forecast-bloom/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Caldera Signature Draw

Single charcoal stroke draws across volcanic dark, sharpens into a geometric caldera cross-section, then softens into a tectonic curve above the ASHVAULT wordmark in Charter Bold.

**Status:** polished · `smile-signature` `hero-kinetic` `path-animation` `brand-motion` `architectural` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/caldera-signature-ash/prompt.md) · [extended](prompts/motion-graphics/caldera-signature-ash/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/caldera-signature-ash/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 4.7s | 105s | 3 | [open](prompts/motion-graphics/caldera-signature-ash/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Flue Gas Scrubbing

8-second looping motion graphic for GreenStack illustrating flue gas scrubbing efficiency using hard industrial geometry, responsive layout, and precise CSS/SVG animations.

**Status:** polished · `explainer` `timeline` `chemistry` `industrial` `data-story` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/carbon-capture-scrubber-efficiency/prompt.md) · [extended](prompts/motion-graphics/carbon-capture-scrubber-efficiency/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/carbon-capture-scrubber-efficiency/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 7.8s | 291s | 2 | [open](prompts/motion-graphics/carbon-capture-scrubber-efficiency/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/carbon-capture-scrubber-efficiency/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 148s | 3 | [open](prompts/motion-graphics/carbon-capture-scrubber-efficiency/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Honeycomb Reduction

A 3D honeycomb lattice where precious-metal catalysts strip oxygen atoms from NOx molecules in a rhythmic, satisfying visual snap. Toxic red inputs become clean green outputs.

**Status:** polished · `explainer` `timeline` `diagram-motion` `chemical` `automotive` `industrial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/catalytic-converter-reduction/prompt.md) · [extended](prompts/motion-graphics/catalytic-converter-reduction/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/catalytic-converter-reduction/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.5s | 154s | 4 | [open](prompts/motion-graphics/catalytic-converter-reduction/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/catalytic-converter-reduction/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 835ms | 145s | 4 | [open](prompts/motion-graphics/catalytic-converter-reduction/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Concept Kong Scroll

Scroll-story for Northmark Studio: six phases from point to brand system — continuous morph; poster at ~1.5s.

**Status:** draft · `scroll-story` `hero-kinetic` `svg-motion` `studio` `process`

[prompt](prompts/motion-graphics/concept-kong-scroll/prompt.md) · [extended](prompts/motion-graphics/concept-kong-scroll/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/concept-kong-scroll/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 2.5s | 243s | 6 | [open](prompts/motion-graphics/concept-kong-scroll/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/concept-kong-scroll/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 158s | 1 | [open](prompts/motion-graphics/concept-kong-scroll/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Corridor Depth Lexicon

Oversized words rendered as architecture at different Z-distances in a CSS 3D perspective corridor — camera thrusts through letter-splits into a depth-sorted typographic void, collapsing to a centered foundry lockup.

**Status:** polished · `type-tunnel` `hero-kinetic` `depth-plane` `foundry` `cinematic` `css-3d` `perspective-corridor` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/corridor-depth-lexicon/prompt.md) · [extended](prompts/motion-graphics/corridor-depth-lexicon/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/corridor-depth-lexicon/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 88s | 3 | [open](prompts/motion-graphics/corridor-depth-lexicon/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Light Guiding Principles

6s loop: Light enters LumenCore fiber, bounces via total internal reflection, exits clean. Interactive bend shows attenuation. High-contrast neon on black.

**Status:** polished · `timeline` `explainer` `optics` `minimal` `geometry` `physics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/fiber-optic-total-internal-reflection/prompt.md) · [extended](prompts/motion-graphics/fiber-optic-total-internal-reflection/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/fiber-optic-total-internal-reflection/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 5.6s | 232s | 4 | [open](prompts/motion-graphics/fiber-optic-total-internal-reflection/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/fiber-optic-total-internal-reflection/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 96s | 3 | [open](prompts/motion-graphics/fiber-optic-total-internal-reflection/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Rasterize the Word

An 8s kinetic identity loop for 'Dot & Grain' studio. CMYK halftone dots drift, snap to a grid, form letters 'D' and 'O' via blend modes, then explode. Seamless, no gradients, responsive.

**Status:** polished · `timeline` `screen-print` `halftone` `pop-art` `identity` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/halftone-rasterize/prompt.md) · [extended](prompts/motion-graphics/halftone-rasterize/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/halftone-rasterize/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.3s | 172s | 8 | [open](prompts/motion-graphics/halftone-rasterize/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/halftone-rasterize/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 154s | 5 | [open](prompts/motion-graphics/halftone-rasterize/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Harbor Night Lower Thirds

6s broadcast lower-third pack for Harbor Night: nameplate enter/hold/exit with marine ink palette and safe-margin discipline.

**Status:** draft · `lower-third` `broadcast` `nameplate` `kinetic-type` `timeline`

[prompt](prompts/motion-graphics/harbor-night-lower-thirds/prompt.md) · [extended](prompts/motion-graphics/harbor-night-lower-thirds/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/harbor-night-lower-thirds/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 3.3s | 378s | 6 | [open](prompts/motion-graphics/harbor-night-lower-thirds/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/harbor-night-lower-thirds/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 76s | 4 | [open](prompts/motion-graphics/harbor-night-lower-thirds/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Yield Curve

A single vertical bar grows physically from dark soil into a wheat stalk, hitting a target line with a mechanical thud as a counter ticks to 4.2M Tons.

**Status:** polished · `timeline` `data-story` `agriculture` `finance` `growth` `editorial` `tactile` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/harvest-yield-metric-arc/prompt.md) · [extended](prompts/motion-graphics/harvest-yield-metric-arc/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/harvest-yield-metric-arc/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.5s | 100s | 6 | [open](prompts/motion-graphics/harvest-yield-metric-arc/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/harvest-yield-metric-arc/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 174s | 2 | [open](prompts/motion-graphics/harvest-yield-metric-arc/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Pascal's Squeeze

6s loop 'Pascal's Squeeze' for HydroForm. Tactile hydraulic pressure multiplication. Desktop/Mobile responsive. Vanilla JS. Acceptance: 60fps, reduced motion support.

**Status:** polished · `explainer` `timeline` `physics` `mechanical` `industrial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/hydraulic-press-reservoir/prompt.md) · [extended](prompts/motion-graphics/hydraulic-press-reservoir/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/hydraulic-press-reservoir/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 370ms | 161s | 6 | [open](prompts/motion-graphics/hydraulic-press-reservoir/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/hydraulic-press-reservoir/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 222s | 5 | [open](prompts/motion-graphics/hydraulic-press-reservoir/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Wet Ink Spread

Create a single-file HTML5/CSS/JS motion graphics piece titled 'Wet Ink Spread' for 'Absorb Press'. Full-bleed viewport, #F0F0F0 background. Centered 'INK' in Baskerville #000000. 8s loop simulating capillary action…

**Status:** polished · `explainer` `texture` `physics` `print` `organic` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/ink-spread-capillary/prompt.md) · [extended](prompts/motion-graphics/ink-spread-capillary/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/ink-spread-capillary/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 6.5s | 93s | 6 | [open](prompts/motion-graphics/ink-spread-capillary/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/ink-spread-capillary/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 75s | 6 | [open](prompts/motion-graphics/ink-spread-capillary/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mono Drop Sequence

Heavy serif glyphs crash onto a paper plate, shaking the canvas and bleeding red ink into the grain. A visceral 6s loop simulating the physical weight of letterpress printing.

**Status:** polished · `timeline` `letterpress` `identity` `print` `kinetic-type` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/letterpress-mono-drop/prompt.md) · [extended](prompts/motion-graphics/letterpress-mono-drop/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/letterpress-mono-drop/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 27s | 88s | 1 | [open](prompts/motion-graphics/letterpress-mono-drop/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/letterpress-mono-drop/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.8s | 91s | 1 | [open](prompts/motion-graphics/letterpress-mono-drop/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Meridian Audit Lockup

8s identity sequence for Meridian Audit: monogram stroke-draw into wordmark with ledger-ink palette and metallic light sweep.

**Status:** draft · `kinetic-identity` `logo-morph` `title-sequence` `brand-motion` `timeline`

[prompt](prompts/motion-graphics/meridian-audit-lockup/prompt.md) · [extended](prompts/motion-graphics/meridian-audit-lockup/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/meridian-audit-lockup/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 9.4s | 291s | 2 | [open](prompts/motion-graphics/meridian-audit-lockup/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/meridian-audit-lockup/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 821ms | 144s | 5 | [open](prompts/motion-graphics/meridian-audit-lockup/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Reverse Osmosis Pressure Explainer

8s motion graphics for AquaFlux visualizing RO pressure mechanics. Dark teal industrial aesthetic, Syne/IBM Plex typography. Particles bounce off membrane; gauge sweeps to 80 PSI. Seamless loop.

**Status:** polished · `explainer` `timeline` `diagram-motion` `fluid-dynamics` `industrial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/osmotic-desalination-pressure/prompt.md) · [extended](prompts/motion-graphics/osmotic-desalination-pressure/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/osmotic-desalination-pressure/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 5.4s | 330s | 1 | [open](prompts/motion-graphics/osmotic-desalination-pressure/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/osmotic-desalination-pressure/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.3s | 230s | 7 | [open](prompts/motion-graphics/osmotic-desalination-pressure/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Patina Timeline

Copper bar slides in warm, then oxidizes through four chemically-accurate stages — raw bronze to full verdigris — as a broadcast lower-third data sequence with clip-path chemical labels.

**Status:** polished · `timeline` `lower-third` `metal` `patina` `broadcast` `verdigris` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/oxidized-copper-timeline/prompt.md) · [extended](prompts/motion-graphics/oxidized-copper-timeline/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/oxidized-copper-timeline/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 183s | 3 | [open](prompts/motion-graphics/oxidized-copper-timeline/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Tear Line

Create a 6-second looping motion graphic titled 'The Tear Line' for 'Rip & Read'. High-contrast editorial style, stark white paper background (#F4F4F4) with grain texture. No digital gradients or soft shadows; use…

**Status:** polished · `paper-motion` `destruction` `reveal` `drama` `print` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/paper-tear-reveal/prompt.md) · [extended](prompts/motion-graphics/paper-tear-reveal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/paper-tear-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.7s | 97s | 2 | [open](prompts/motion-graphics/paper-tear-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/paper-tear-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 102s | 4 | [open](prompts/motion-graphics/paper-tear-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### ThermoStore: Latent Heat Buffer

An 8s broadcast loop visualizing Phase Change Material (PCM) buffering heat. A solid block melts layer-by-layer under a heat spike, holding temperature flat (latent plateau) before solidifying to release energy.…

**Status:** polished · `timeline` `explainer` `thermodynamics` `geometry` `minimal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/phase-change-latent-heat/prompt.md) · [extended](prompts/motion-graphics/phase-change-latent-heat/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/phase-change-latent-heat/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 4.7s | 197s | 6 | [open](prompts/motion-graphics/phase-change-latent-heat/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/phase-change-latent-heat/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 161s | 2 | [open](prompts/motion-graphics/phase-change-latent-heat/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Platen Impact Lockup

A visceral 4s loop simulating a printing press platen striking paper. A massive 'A' falls, impacts with shake and ink bleed, settling into a static editorial poster. Vanilla JS/CSS, responsive, accessible.

**Status:** polished · `hero-kinetic` `press-mechanics` `rigid-type` `editorial-print` `high-contrast` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/platen-impact-lockup/prompt.md) · [extended](prompts/motion-graphics/platen-impact-lockup/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/platen-impact-lockup/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.4s | 111s | 4 | [open](prompts/motion-graphics/platen-impact-lockup/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/platen-impact-lockup/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 119s | 1 | [open](prompts/motion-graphics/platen-impact-lockup/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Caustic Refraction Loop

Scroll-driven optical simulation for Vitreous Labs. Light refraction, caustic patterns, and water level manipulation via SVG filters and Snell's law approximation. Quiet luxury aesthetic, no glassmorphism.

**Status:** polished · `hero-kinetic` `light-refraction` `glass` `architectural` `caustics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/saline-glass-caustics/prompt.md) · [extended](prompts/motion-graphics/saline-glass-caustics/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/saline-glass-caustics/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.1s | 158s | 8 | [open](prompts/motion-graphics/saline-glass-caustics/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/saline-glass-caustics/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 186s | 5 | [open](prompts/motion-graphics/saline-glass-caustics/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Seismic Event Marker

An 8s broadcast loop visualizing earthquake early warning: flat monitoring line, sharp P-wave spike, rolling S-wave arrival, and a pin-drop epicenter marker with magnitude readout.

**Status:** polished · `timeline` `seismic` `monitoring` `earthquake` `early-warning` `data-viz` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/seismic-event-marker/prompt.md) · [extended](prompts/motion-graphics/seismic-event-marker/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/seismic-event-marker/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 3.5s | 213s | 7 | [open](prompts/motion-graphics/seismic-event-marker/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/seismic-event-marker/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 116s | 7 | [open](prompts/motion-graphics/seismic-event-marker/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Signal Type Hero

Full-bleed kinetic typography hero for Signal Atelier: Communication Design energy with masks, glyph axes, and a poster-strong hold at ~1.5s.

**Status:** draft · `hero-kinetic` `kinetic-type` `masks` `studio` `full-bleed`

[prompt](prompts/motion-graphics/signal-type-hero/prompt.md) · [extended](prompts/motion-graphics/signal-type-hero/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/signal-type-hero/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 3.8s | 134s | 1 | [open](prompts/motion-graphics/signal-type-hero/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/signal-type-hero/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 711ms | 94s | 2 | [open](prompts/motion-graphics/signal-type-hero/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Slip Cast Morph

Scroll-driven slip-casting sequence: viscous SVG path morphs pour, drain, trim, and reveal a bisque-fired vessel form against bone-white ground. TENCHŌ wordmark masked by the falling stream at poster frame.

**Status:** polished · `hero-kinetic` `scroll-story` `material-poetry` `fluid-dynamics` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/slip-cast-morph-pour/prompt.md) · [extended](prompts/motion-graphics/slip-cast-morph-pour/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/slip-cast-morph-pour/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 5.9s | 171s | 2 | [open](prompts/motion-graphics/slip-cast-morph-pour/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Smile Line Signature

Signature path for Warmmark Studio: one line → abstract mark → smile curve + wordmark — no emoji; poster hold at ~1.5s.

**Status:** draft · `smile-signature` `hero-kinetic` `path-animation` `brand-motion` `studio`

[prompt](prompts/motion-graphics/smile-line-signature/prompt.md) · [extended](prompts/motion-graphics/smile-line-signature/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/smile-line-signature/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 3.0s | 165s | 4 | [open](prompts/motion-graphics/smile-line-signature/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/smile-line-signature/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 921ms | 93s | 2 | [open](prompts/motion-graphics/smile-line-signature/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Subway Glyph Run

Track names fly past as subway station signage in CSS 3D perspective — Clarendon Condensed Heavy on yellow-bordered boards rushing toward a dead-center vanishing point, scanline shimmer at depth.

**Status:** polished · `type-tunnel` `hero-kinetic` `identity` `music` `perspective` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/motion-graphics/subway-tunnel-glyph-run/prompt.md) · [extended](prompts/motion-graphics/subway-tunnel-glyph-run/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/subway-tunnel-glyph-run/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 5.5s | 119s | 5 | [open](prompts/motion-graphics/subway-tunnel-glyph-run/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Volt Route Explainer

10s four-beat explainer for Volt Route: grid problem → path solve → capacity payoff with hazard-stripe diagram motion.

**Status:** draft · `explainer` `data-story` `kinetic-type` `infrastructure` `timeline`

[prompt](prompts/motion-graphics/volt-route-explainer/prompt.md) · [extended](prompts/motion-graphics/volt-route-explainer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/motion-graphics/volt-route-explainer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 3.7s | 411s | 4 | [open](prompts/motion-graphics/volt-route-explainer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/motion-graphics/volt-route-explainer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 759ms | 118s | 4 | [open](prompts/motion-graphics/volt-route-explainer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Concepts

### Abyssal Pressure Depth Scale

A vertical data visualization simulating ocean depth, where UI elements compress and distort under simulated hydrostatic pressure, revealing submersible specs.

**Status:** polished · `deep-sea` `data-visualization` `pressure` `submersible` `cyan` `vertical-scroll` `scientific` `glass` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/abyssal-pressure-depth-scale/prompt.md) · [extended](prompts/concepts/abyssal-pressure-depth-scale/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/abyssal-pressure-depth-scale/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.7s | 398s | 8 | [open](prompts/concepts/abyssal-pressure-depth-scale/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/abyssal-pressure-depth-scale/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 679ms | 172s | 6 | [open](prompts/concepts/abyssal-pressure-depth-scale/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Anodized Titanium Blotter

A color selection interface where users 'anodize' a titanium plate by adjusting voltage, shifting its iridescent oxide layer from straw to blue to purple.

**Status:** polished · `titanium` `anodizing` `color-picker` `chemistry` `tool` `gradient` `calm` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/anodized-titanium-blotter/prompt.md) · [extended](prompts/concepts/anodized-titanium-blotter/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/anodized-titanium-blotter/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 326s | 6 | [open](prompts/concepts/anodized-titanium-blotter/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/anodized-titanium-blotter/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 149s | 7 | [open](prompts/concepts/anodized-titanium-blotter/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Batik Wax Resist Flow

A generative textile pattern generator simulating the Batik process: hot wax applied to fabric resists dye, creating intricate, organic floral motifs.

**Status:** polished · `batik` `indonesia` `textile` `dye` `wax` `pattern` `fluid` `craft` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/batik-wax-resist-flow/prompt.md) · [extended](prompts/concepts/batik-wax-resist-flow/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/batik-wax-resist-flow/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.8s | 368s | 8 | [open](prompts/concepts/batik-wax-resist-flow/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/batik-wax-resist-flow/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 163s | 5 | [open](prompts/concepts/batik-wax-resist-flow/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Beeswax Coating Layer

A visual layering system where semi-translucent beeswax coats a dark substrate, revealing warm amber tones and grain as the coating thickens or melts.

**Status:** polished · `beeswax` `coating` `texture` `amber` `organic` `translucency` `warmth` `craft` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/beeswax-coating-layer/prompt.md) · [extended](prompts/concepts/beeswax-coating-layer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/beeswax-coating-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 275s | 7 | [open](prompts/concepts/beeswax-coating-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/beeswax-coating-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 618ms | 156s | 4 | [open](prompts/concepts/beeswax-coating-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Bioluminescent Spore Dispersion

A generative visual where bioluminescent spores drift upward in a dark void, reacting to mouse proximity with gentle repulsion and light scattering.

**Status:** polished · `bioluminescence` `spore` `particle-system` `nocturnal` `dispersion` `glow` `organic` `simulation` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/bioluminescent-spore-dispersion/prompt.md) · [extended](prompts/concepts/bioluminescent-spore-dispersion/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/bioluminescent-spore-dispersion/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.8s | 8 | [open](prompts/concepts/bioluminescent-spore-dispersion/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/bioluminescent-spore-dispersion/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 181ms | 123s | 5 | [open](prompts/concepts/bioluminescent-spore-dispersion/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Carbon Fiber Weave Configurator

A product configurator where users change the layup of carbon fiber, with real-time texture shifts and directional light reflections indicating fiber orientation.

**Status:** polished · `carbon-fiber` `composite` `configurator` `tech` `tactile` `weave` `industrial` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/carbon-fiber-weave-configurator/prompt.md) · [extended](prompts/concepts/carbon-fiber-weave-configurator/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/carbon-fiber-weave-configurator/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.2s | 9 | [open](prompts/concepts/carbon-fiber-weave-configurator/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/carbon-fiber-weave-configurator/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 632ms | 139s | 2 | [open](prompts/concepts/carbon-fiber-weave-configurator/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cargo Manifest Ink Stamp

A digital document interface where 'approval' is a physical rubber stamp action. Users drag, rotate, and press a stamp onto textured manifest paper, leaving imperfect ink bleeds.

**Status:** polished · `logistics` `shipping` `rubber-stamp` `paper-texture` `manual-process` `ink-bleed` `document` `industrial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/cargo-manifest-ink-stamp/prompt.md) · [extended](prompts/concepts/cargo-manifest-ink-stamp/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/cargo-manifest-ink-stamp/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 396ms | 314s | 8 | [open](prompts/concepts/cargo-manifest-ink-stamp/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/cargo-manifest-ink-stamp/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 737ms | 215s | 7 | [open](prompts/concepts/cargo-manifest-ink-stamp/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cast Iron Seasoning Layer

An interactive visualization of cast iron pan seasoning buildup, showing how heat and oil create a microscopic polymer layer over time.

**Status:** polished · `cast-iron` `seasoning` `culinary` `patina` `thermal` `industrial-kitchen` `material-science` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/cast-iron-seasoning-layer/prompt.md) · [extended](prompts/concepts/cast-iron-seasoning-layer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/cast-iron-seasoning-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 550s | 6 | [open](prompts/concepts/cast-iron-seasoning-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/cast-iron-seasoning-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 982ms | 228s | 3 | [open](prompts/concepts/cast-iron-seasoning-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Desert Varnish Patina Map

A data visualization where information is revealed by simulating the slow accumulation of desert varnish on rock surfaces, using time-based oxidation effects.

**Status:** polished · `desert-varnish` `patina` `rock-surface` `data-layer` `oxidation` `clay` `slow-reveal` `geology` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/desert-varnish-patina-map/prompt.md) · [extended](prompts/concepts/desert-varnish-patina-map/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/desert-varnish-patina-map/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 411s | 8 | [open](prompts/concepts/desert-varnish-patina-map/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/desert-varnish-patina-map/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 640ms | 274s | 6 | [open](prompts/concepts/desert-varnish-patina-map/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Dune Strata Geology Map

An interactive topographical visualization of desert strata, featuring long, sharp shadows and heat-haze distortion on a bone-white background.

**Status:** polished · `geology` `minimalist` `topography` `arid` `interactive-map` `data-visualization` `bone-white` `long-shadows` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/dune-strata-geology-map/prompt.md) · [extended](prompts/concepts/dune-strata-geology-map/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/dune-strata-geology-map/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.8s | 9 | [open](prompts/concepts/dune-strata-geology-map/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/dune-strata-geology-map/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 608ms | 160s | 3 | [open](prompts/concepts/dune-strata-geology-map/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Editorial Brutalist System

Art-direction system: modular editorial brutalism — concrete grid, ink type, rules as structure, not decoration.

**Status:** draft · `system` `brutalist` `editorial` `type` `grid`

[prompt](prompts/concepts/editorial-brutalist-system/prompt.md) · [extended](prompts/concepts/editorial-brutalist-system/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/editorial-brutalist-system/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 12s | 8 | [open](prompts/concepts/editorial-brutalist-system/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/editorial-brutalist-system/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 984ms | 147s | 2 | [open](prompts/concepts/editorial-brutalist-system/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Emulsion Breakpoint Visualizer

A generative visualization of sauce emulsion stability. Users adjust fat/oil ratios and agitation speed to see if the mixture holds or breaks.

**Status:** polished · `emulsion` `fluid-dynamics` `sauce` `physics` `culinary` `generative` `viscous` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/emulsion-breakpoint-visualizer/prompt.md) · [extended](prompts/concepts/emulsion-breakpoint-visualizer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/emulsion-breakpoint-visualizer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 374s | 8 | [open](prompts/concepts/emulsion-breakpoint-visualizer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/emulsion-breakpoint-visualizer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 177s | 5 | [open](prompts/concepts/emulsion-breakpoint-visualizer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ferrofluid Magnetic Response

A viscous black ferrofluid pool that reacts to cursor movement, forming sharp spikes and flowing pools based on simulated magnetic field strength.

**Status:** polished · `ferrofluid` `physics-simulation` `viscous` `black-material` `interactive` `liquid` `magnetism` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/ferrofluid-magnetic-response/prompt.md) · [extended](prompts/concepts/ferrofluid-magnetic-response/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/ferrofluid-magnetic-response/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 319ms | 247s | 7 | [open](prompts/concepts/ferrofluid-magnetic-response/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/ferrofluid-magnetic-response/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 638ms | 175s | 2 | [open](prompts/concepts/ferrofluid-magnetic-response/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Gasket Compression Diagram

A cross-section visualization of a rubber gasket being compressed between two flanges, showing material deformation and seal integrity in a calm, slow motion.

**Status:** polished · `gasket` `compression` `mechanical` `sealing` `animation` `calm` `industrial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/gasket-compression-diagram/prompt.md) · [extended](prompts/concepts/gasket-compression-diagram/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/gasket-compression-diagram/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 245s | 8 | [open](prompts/concepts/gasket-compression-diagram/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/gasket-compression-diagram/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 880ms | 174s | 5 | [open](prompts/concepts/gasket-compression-diagram/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Glass Blown Syllable Expansion

Typography behaves like molten glass, expanding and cooling under simulated heat. Hovering a word heats it, causing it to swell and refract light before settling.

**Status:** polished · `glass-blowing` `kinetic-type` `thermal-expansion` `molten-material` `hierarchy` `physics` `transparent` `furnace` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/glass-blown-syllable-expansion/prompt.md) · [extended](prompts/concepts/glass-blown-syllable-expansion/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/glass-blown-syllable-expansion/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.8s | 197s | 8 | [open](prompts/concepts/glass-blown-syllable-expansion/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/glass-blown-syllable-expansion/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 712ms | 87s | 4 | [open](prompts/concepts/glass-blown-syllable-expansion/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Halftone Dot Mechanism

Interactive print simulation where images are formed by mechanical CMYK dot clusters. Hovering over text causes the halftone screen to rotate and scale, revealing the underlying photographic detail through dot gain.

**Status:** polished · `halftone` `screen-print` `mechanical` `monochrome` `raster` `editorial-print` `dot-gain` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/halftone-dot-mechanism/prompt.md) · [extended](prompts/concepts/halftone-dot-mechanism/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/halftone-dot-mechanism/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 223s | 9 | [open](prompts/concepts/halftone-dot-mechanism/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/halftone-dot-mechanism/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 185ms | 170s | 8 | [open](prompts/concepts/halftone-dot-mechanism/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hazard Tape Peel Reveal

A UI layer covered in diagonal hazard tape that peels away to reveal safe, clean content underneath, emphasizing physical adhesive resistance and tearing physics.

**Status:** draft · `hazard-tape` `peel-motion` `construction` `sticky` `adhesive` `warning` `site-survey` `material-physics` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/hazard-tape-peel-reveal/prompt.md) · [extended](prompts/concepts/hazard-tape-peel-reveal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/hazard-tape-peel-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 171s | 6 | [open](prompts/concepts/hazard-tape-peel-reveal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/hazard-tape-peel-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 671ms | 145s | 3 | [open](prompts/concepts/hazard-tape-peel-reveal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Heat Haze Text Warp

Typography that vibrates and distorts via simulated heat haze, using SVG filters and displacement maps to mimic air refraction in a hot desert.

**Status:** polished · `heat-haze` `optical-distortion` `kinetic-type` `sun-bleached` `air-refraction` `minimal` `bone` `vibration` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/heat-haze-text-warp/prompt.md) · [extended](prompts/concepts/heat-haze-text-warp/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/heat-haze-text-warp/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 159s | 9 | [open](prompts/concepts/heat-haze-text-warp/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/heat-haze-text-warp/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 904ms | 66s | 7 | [open](prompts/concepts/heat-haze-text-warp/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Kiln-Fired Glaze Sample

A color selection interface where hues are represented by physical ceramic glaze chips, with heat-warp transitions and kiln-lighting ambiance.

**Status:** polished · `ceramics` `glaze` `color-picker` `material` `tactile` `kiln` `sample` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/kiln-fired-glaze-sample/prompt.md) · [extended](prompts/concepts/kiln-fired-glaze-sample/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/kiln-fired-glaze-sample/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.9s | 8 | [open](prompts/concepts/kiln-fired-glaze-sample/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/kiln-fired-glaze-sample/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 153s | 3 | [open](prompts/concepts/kiln-fired-glaze-sample/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Kintsugi Gold Seam Heal

An interactive visualization of broken ceramic shards rejoined with lacquer and gold dust, illustrating resilience through visible, beautiful repair.

**Status:** polished · `kintsugi` `japan` `repair` `gold-leaf` `ceramics` `wabi-sabi` `resilience` `interactive` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/kintsugi-gold-seam-heal/prompt.md) · [extended](prompts/concepts/kintsugi-gold-seam-heal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/kintsugi-gold-seam-heal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 337ms | 263s | 6 | [open](prompts/concepts/kintsugi-gold-seam-heal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/kintsugi-gold-seam-heal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 259s | 1 | [open](prompts/concepts/kintsugi-gold-seam-heal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Linen Fold Typography

Typography that behaves like folded linen. Text is printed on fabric that creases, folds, and drapes, creating soft shadows and depth.

**Status:** polished · `linen` `textile` `typography` `fold` `soft` `texture` `organic` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/linen-fold-typography/prompt.md) · [extended](prompts/concepts/linen-fold-typography/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/linen-fold-typography/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.9s | 6 | [open](prompts/concepts/linen-fold-typography/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/linen-fold-typography/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 618ms | 80s | 2 | [open](prompts/concepts/linen-fold-typography/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Magnetic Morph Wordmark

A brand wordmark where letters act like magnetic poles. On hover, adjacent letters are pulled toward the cursor, distorting the geometry before snapping back into perfect alignment.

**Status:** polished · `logo-motion` `svg-morphing` `magnetic-interaction` `branding` `fluid` `interactive` `vector` `identity` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/magnetic-morph-wordmark/prompt.md) · [extended](prompts/concepts/magnetic-morph-wordmark/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/magnetic-morph-wordmark/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.7s | 9 | [open](prompts/concepts/magnetic-morph-wordmark/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/magnetic-morph-wordmark/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 613ms | 83s | 3 | [open](prompts/concepts/magnetic-morph-wordmark/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mirage Optical Illusion Kit

A UI component library where elements appear to dissolve or warp due to simulated heat haze and optical refraction on a sun-bleached canvas.

**Status:** polished · `optical-illusion` `minimalist` `interactive` `desert` `heat-haze` `ui-kit` `experimental` `perspective` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/mirage-optical-illusion-kit/prompt.md) · [extended](prompts/concepts/mirage-optical-illusion-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/mirage-optical-illusion-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.4s | 6 | [open](prompts/concepts/mirage-optical-illusion-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/mirage-optical-illusion-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 988ms | 96s | 4 | [open](prompts/concepts/mirage-optical-illusion-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Moroccan Tadelakt Polish

An interactive material study of Tadelakt, Moroccan lime plaster. Users 'polish' rough stone with a river stone to reveal a smooth, water-resistant, glossy surface.

**Status:** draft · `tadelakt` `morocco` `plaster` `polish` `stone` `texture` `interactive` `material` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/moroccan-tadelakt-polish/prompt.md) · [extended](prompts/concepts/moroccan-tadelakt-polish/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 368ms | 237s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/moroccan-tadelakt-polish/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 183s | 3 | [open](prompts/concepts/moroccan-tadelakt-polish/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Neon Tube Flicker Wiring

Typography as vintage neon tubes. Letters are outlined strokes that fill with light. Imperfect flickering, buzzing, and wiring delays create a nostalgic, electric atmosphere.

**Status:** polished · `neon-sign` `kinetic-type` `electrical` `night` `vintage` `glow` `imperfection` `urban` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/neon-tube-flicker-wiring/prompt.md) · [extended](prompts/concepts/neon-tube-flicker-wiring/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/neon-tube-flicker-wiring/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 313s | 6 | [open](prompts/concepts/neon-tube-flicker-wiring/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/neon-tube-flicker-wiring/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 678ms | 146s | 6 | [open](prompts/concepts/neon-tube-flicker-wiring/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Night Blooming Time-Lapse

A seamless loop animation of a night-blooming flower (like a Moonflower) unfurling under a moonlit sky, with soft focus and slow, deliberate motion.

**Status:** polished · `time-lapse` `botanical` `night-blooming` `animation` `nocturnal` `unfurl` `moonlight` `organic` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/night-blooming-time-lapse/prompt.md) · [extended](prompts/concepts/night-blooming-time-lapse/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/night-blooming-time-lapse/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.7s | 6 | [open](prompts/concepts/night-blooming-time-lapse/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/night-blooming-time-lapse/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 589ms | 187s | 3 | [open](prompts/concepts/night-blooming-time-lapse/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Nocturnal Garden Moodboard

Night-garden brand moodboard for Lumenflora: bioluminescent botanicals, velvet dark, restrained type specimens.

**Status:** draft · `moodboard` `garden` `nocturnal` `atmosphere` `brand`

[prompt](prompts/concepts/nocturnal-garden-moodboard/prompt.md) · [extended](prompts/concepts/nocturnal-garden-moodboard/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/nocturnal-garden-moodboard/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.9s | 8 | [open](prompts/concepts/nocturnal-garden-moodboard/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/nocturnal-garden-moodboard/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 576ms | 293s | 1 | [open](prompts/concepts/nocturnal-garden-moodboard/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Offset Plate Registration Error

A kinetic type system where text layers (C, M, Y, K) slide into perfect alignment on scroll, simulating the high-tension registration of a press.

**Status:** polished · `print-design` `offset-lithography` `color-separation` `misalignment` `cmyk` `ink-layer` `vintage-tech` `glitch-art` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/offset-plate-registration-error/prompt.md) · [extended](prompts/concepts/offset-plate-registration-error/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/offset-plate-registration-error/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.1s | 317s | 8 | [open](prompts/concepts/offset-plate-registration-error/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/offset-plate-registration-error/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 740ms | 145s | 2 | [open](prompts/concepts/offset-plate-registration-error/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Oxidized Coin Valuation

A data card where the 'value' is revealed by cleaning a tarnished coin. Scrubbing the patina reveals the underlying metal and a numerical value.

**Status:** polished · `coin` `oxidation` `data` `finance` `texture` `patina` `interaction` `haptic` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/oxidized-coin-valuation/prompt.md) · [extended](prompts/concepts/oxidized-coin-valuation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/oxidized-coin-valuation/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 8.3s | 8 | [open](prompts/concepts/oxidized-coin-valuation/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/oxidized-coin-valuation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 751ms | 160s | 4 | [open](prompts/concepts/oxidized-coin-valuation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Photocopy Contrast Degradation

A high-contrast black-and-white interface where elements degrade into noisy, high-contrast photocopy artifacts the longer they are viewed or scrolled past.

**Status:** polished · `photocopy` `xerox` `high-contrast` `noise` `halftone` `punk` `zine` `distortion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/photocopy-contrast-degradation/prompt.md) · [extended](prompts/concepts/photocopy-contrast-degradation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/photocopy-contrast-degradation/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 352s | 8 | [open](prompts/concepts/photocopy-contrast-degradation/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/photocopy-contrast-degradation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 771ms | 203s | 6 | [open](prompts/concepts/photocopy-contrast-degradation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Piano Key Strike Cascade

Typography mimics piano keys. Letters are rectangular blocks that 'strike' down like hammers when triggered, creating a rhythmic, percussive text reveal.

**Status:** polished · `piano` `kinetic-type` `mechanical-motion` `staccato` `audio-visual` `percussive` `black-white` `rhythm` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/piano-key-strike-cascade/prompt.md) · [extended](prompts/concepts/piano-key-strike-cascade/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/piano-key-strike-cascade/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 2.8s | 308s | 6 | [open](prompts/concepts/piano-key-strike-cascade/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/piano-key-strike-cascade/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 626ms | 54s | 5 | [open](prompts/concepts/piano-key-strike-cascade/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Porcelain Insulator Hysteresis

A visualization of electrical hysteresis in porcelain insulators, where the loop is drawn as a smooth, white ceramic curve against a dark, quiet background.

**Status:** polished · `ceramic` `electrical-engineering` `hysteresis-loop` `data-viz` `calm` `industrial` `insulation` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/porcelain-insulator-hysteresis/prompt.md) · [extended](prompts/concepts/porcelain-insulator-hysteresis/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/porcelain-insulator-hysteresis/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 292ms | 232s | 6 | [open](prompts/concepts/porcelain-insulator-hysteresis/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/porcelain-insulator-hysteresis/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 619ms | 185s | 1 | [open](prompts/concepts/porcelain-insulator-hysteresis/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Pressure Gauge Needle Sync

A multi-gauge dashboard where mechanical needles vibrate and sync based on simulated pressure loads. Steam bursts occur at critical thresholds, shaking the UI.

**Status:** draft · `analog-gauge` `pressure` `steam` `mechanical` `sync` `industrial` `steam` `vibration` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/pressure-gauge-needle-sync/prompt.md) · [extended](prompts/concepts/pressure-gauge-needle-sync/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/pressure-gauge-needle-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 211s | 8 | [open](prompts/concepts/pressure-gauge-needle-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/pressure-gauge-needle-sync/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 158s | 2 | [open](prompts/concepts/pressure-gauge-needle-sync/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Resonant Vowel Visualizer

Typography that reacts to vocal frequency. Letters expand, contract, and distort based on real-time audio input, visualizing the physics of sound through kinetic type.

**Status:** polished · `acoustic` `kinetic-type` `audio-reactive` `generative` `linguistics` `spring-physics` `dark-ui` `experimental` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/resonant-vowel-visualizer/prompt.md) · [extended](prompts/concepts/resonant-vowel-visualizer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/resonant-vowel-visualizer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.4s | 9 | [open](prompts/concepts/resonant-vowel-visualizer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/resonant-vowel-visualizer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 833ms | 132s | 2 | [open](prompts/concepts/resonant-vowel-visualizer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Saline Crystal Growth Timer

A countdown UI where time is measured by the geometric growth of salt crystals in a solution. As the timer runs, intricate 3D crystal structures form.

**Status:** polished · `crystal` `saline` `timer` `generative` `macro` `geometric` `slow-motion` `ui-component` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/saline-crystal-growth-timer/prompt.md) · [extended](prompts/concepts/saline-crystal-growth-timer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/saline-crystal-growth-timer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 349ms | 457s | 6 | [open](prompts/concepts/saline-crystal-growth-timer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/saline-crystal-growth-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 716ms | 176s | 2 | [open](prompts/concepts/saline-crystal-growth-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Salt Flat Horizon Alignment

An interface where text and UI elements align to a distant, flat salt horizon, using extreme perspective and shadow length to convey scale and stillness.

**Status:** polished · `salt-flats` `horizon` `alignment` `ultra-wide` `perspective` `arid` `bone-white` `long-shadows` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/salt-flat-horizon-alignment/prompt.md) · [extended](prompts/concepts/salt-flat-horizon-alignment/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/salt-flat-horizon-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.6s | 145s | 2 | [open](prompts/concepts/salt-flat-horizon-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/salt-flat-horizon-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 150s | 5 | [open](prompts/concepts/salt-flat-horizon-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Slaked Lime Cure Timer

A status indicator that visualizes the slow carbonation of slaked lime, where a rough grey patch transforms into smooth white stone over time.

**Status:** polished · `material` `time` `stone` `progress` `carbonation` `concrete` `calm` `ui-component` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/slaked-lime-cure-timer/prompt.md) · [extended](prompts/concepts/slaked-lime-cure-timer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/slaked-lime-cure-timer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.6s | 8 | [open](prompts/concepts/slaked-lime-cure-timer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/slaked-lime-cure-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 772ms | 152s | 6 | [open](prompts/concepts/slaked-lime-cure-timer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Soft Industrial Toolkit

Design toolkit blending soft UI radii with industrial material cues — aluminum, porcelain, quiet warning stripes.

**Status:** draft · `system` `industrial` `soft` `product` `tokens`

[prompt](prompts/concepts/soft-industrial-toolkit/prompt.md) · [extended](prompts/concepts/soft-industrial-toolkit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/soft-industrial-toolkit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 5.8s | 9 | [open](prompts/concepts/soft-industrial-toolkit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/soft-industrial-toolkit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 863ms | 225s | 4 | [open](prompts/concepts/soft-industrial-toolkit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Solar Flare Corona Visualization

Interactive solar corona visualization where magnetic field lines warp and plasma flares erupt, controlled by user-adjustable magnetic pressure.

**Status:** polished · `astronomy` `plasma-simulation` `data-visualization` `heat` `glow` `scientific` `dark-mode` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/solar-flare-corona-visualization/prompt.md) · [extended](prompts/concepts/solar-flare-corona-visualization/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/solar-flare-corona-visualization/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.5s | 327s | 9 | [open](prompts/concepts/solar-flare-corona-visualization/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/solar-flare-corona-visualization/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 186s | 2 | [open](prompts/concepts/solar-flare-corona-visualization/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Stamped Manifest Alignment

A digital document verification interface where users must manually align and 'stamp' approval marks. The stamp leaves an imperfect, ink-bleeding impression on textured paper.

**Status:** draft · `rubber-stamp` `ink-bleed` `logistics` `paper-texture` `verification` `manual` `clerk` `audit` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/stamped-manifest-alignment/prompt.md) · [extended](prompts/concepts/stamped-manifest-alignment/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/stamped-manifest-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.2s | 184s | 8 | [open](prompts/concepts/stamped-manifest-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/stamped-manifest-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 692ms | 193s | 5 | [open](prompts/concepts/stamped-manifest-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Substation Relay Status Board

A utility dashboard mimicking physical relay panels. Status changes trigger mechanical relay clicks, LED matrix updates, and hazard stripe shifts.

**Status:** polished · `electrical-substation` `relay-logic` `status-indicator` `high-voltage` `utility-ui` `mono-type` `safety` `infrastructure` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/substation-relay-status-board/prompt.md) · [extended](prompts/concepts/substation-relay-status-board/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/substation-relay-status-board/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 3.8s | 337s | 8 | [open](prompts/concepts/substation-relay-status-board/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/substation-relay-status-board/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 739ms | 138s | 2 | [open](prompts/concepts/substation-relay-status-board/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sun-Bleached Textile Swatches

A digital fabric swatch selector featuring high-res textures of desert-worn textiles, with long shadows and natural light simulation.

**Status:** polished · `textile` `material` `desaturated` `texture` `swatch` `fashion` `arid` `natural-light` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/sun-bleached-textile-swatches/prompt.md) · [extended](prompts/concepts/sun-bleached-textile-swatches/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/sun-bleached-textile-swatches/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.3s | 8 | [open](prompts/concepts/sun-bleached-textile-swatches/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/sun-bleached-textile-swatches/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 993ms | 172s | 6 | [open](prompts/concepts/sun-bleached-textile-swatches/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sushi Neta Freshness Grid

A data visualization dashboard for sushi chefs, tracking fish freshness via temperature, time, and texture degradation in a sterile blue-white interface.

**Status:** polished · `sushi` `freshness` `data-viz` `culinary` `precision` `blue-white` `minimalist` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/sushi-neta-freshness-grid/prompt.md) · [extended](prompts/concepts/sushi-neta-freshness-grid/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/sushi-neta-freshness-grid/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 347s | 6 | [open](prompts/concepts/sushi-neta-freshness-grid/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/sushi-neta-freshness-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 229s | 7 | [open](prompts/concepts/sushi-neta-freshness-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Tidal Glass Horizon

A serene, abstract interface where a horizon line shifts like a tide, refracting text and imagery through a simulated curved glass lens. Quiet luxury aesthetic.

**Status:** polished · `horizon` `glass-refraction` `tide` `minimalist` `ambient` `luxury` `saline` `gradient` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/tidal-glass-horizon/prompt.md) · [extended](prompts/concepts/tidal-glass-horizon/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/tidal-glass-horizon/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.7s | 378s | 8 | [open](prompts/concepts/tidal-glass-horizon/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/tidal-glass-horizon/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 136s | 1 | [open](prompts/concepts/tidal-glass-horizon/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Tunnel Ventilation Baffle

An interactive visualization of a tunnel ventilation system. Airflow vectors push against metal baffles, which rotate to regulate flow. Tension between air pressure and mechanical resistance.

**Status:** polished · `civil-engineering` `airflow` `baffle` `industrial-design` `motion` `safety` `infrastructure` `metal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/tunnel-ventilation-baffle/prompt.md) · [extended](prompts/concepts/tunnel-ventilation-baffle/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/tunnel-ventilation-baffle/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 1.1s | 326s | 9 | [open](prompts/concepts/tunnel-ventilation-baffle/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/tunnel-ventilation-baffle/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 134s | 6 | [open](prompts/concepts/tunnel-ventilation-baffle/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Typographic Tidal Lock

Celestial mechanics meets typography. Text orbits a central point, with speed and scale dictated by simulated gravity wells. A study in circular motion and hierarchical focus.

**Status:** polished · `orbital` `kinetic-type` `circular-text` `planetary` `minimalist` `css-animation` `space` `gravity` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/typographic-tidal-lock/prompt.md) · [extended](prompts/concepts/typographic-tidal-lock/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/typographic-tidal-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 7.7s | 8 | [open](prompts/concepts/typographic-tidal-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/typographic-tidal-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 943ms | 87s | 5 | [open](prompts/concepts/typographic-tidal-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Volcanic Ash Layer Accumulator

A slow-motion visualization of volcanic ash falling and settling in distinct strata, creating a textured, gray-scale topography over time.

**Status:** draft · `volcanic` `particle-system` `accumulation` `gray-scale` `texture` `slow-motion` `geology` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/volcanic-ash-layer-accumulator/prompt.md) · [extended](prompts/concepts/volcanic-ash-layer-accumulator/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 411ms | 281s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/volcanic-ash-layer-accumulator/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 678ms | 131s | 2 | [open](prompts/concepts/volcanic-ash-layer-accumulator/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Wet Leaf Surface Tension

Macro-view of dark, glossy leaves where water droplets form, merge, and roll off, revealing sharp reflections of moonlight and distorted background colors.

**Status:** polished · `surface-tension` `liquid` `botanical` `nocturnal` `reflection` `macro` `physics` `water` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/wet-leaf-surface-tension/prompt.md) · [extended](prompts/concepts/wet-leaf-surface-tension/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/wet-leaf-surface-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 6.6s | 9 | [open](prompts/concepts/wet-leaf-surface-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/wet-leaf-surface-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 162s | 2 | [open](prompts/concepts/wet-leaf-surface-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Wood Type Incremental Heat

Heavy wooden letterpress blocks warp and expand under simulated cursor heat, revealing the grain and texture of the material beneath the ink.

**Status:** polished · `letterpress` `wood-type` `thermal-expansion` `texture` `craft` `kinetic-type` `analog` `heat-distortion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/concepts/wood-type-incremental-heat/prompt.md) · [extended](prompts/concepts/wood-type-incremental-heat/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/concepts/wood-type-incremental-heat/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | 352ms | 299s | 8 | [open](prompts/concepts/wood-type-incremental-heat/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/wood-type-incremental-heat/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 700ms | 123s | 1 | [open](prompts/concepts/wood-type-incremental-heat/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Woven Wire Loom Grid

A navigation grid where links are represented by taut steel wires that vibrate and weave over/under each other when hovered, mimicking a loom's tension.

**Status:** draft · `wire` `weave` `grid` `tactile` `interaction` `metal` `structure` `generative` · brief by `qwen3.8-flash-next`

[prompt](prompts/concepts/woven-wire-loom-grid/prompt.md) · [extended](prompts/concepts/woven-wire-loom-grid/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo](https://github.com/gufo-org/gufo) | off | — | — | — | — | 190s | — | — |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/concepts/woven-wire-loom-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 617ms | 114s | 3 | [open](prompts/concepts/woven-wire-loom-grid/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Games

### Balance Scale Gold

Build 'Balance Scale Gold', a physics-based browser game where players stack gold weights on a brass scale. Achieve rotational equilibrium by managing torque and tilt to reach target mass without exceeding 30 degrees.

**Status:** polished · `physics` `balance` `stacking` `precision` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/balance-scale-gold/prompt.md) · [extended](prompts/games/balance-scale-gold/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/balance-scale-gold/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 4.1s | 356s | 8 | [open](prompts/games/balance-scale-gold/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 288ms | 136s | — | — |

---

### Bioluminescent Firefly Pulse

A rhythm game where players sync clicks with an emergent swarm pulse. Join the bioluminescent rhythm, avoid desyncs, and master the chaotic beat in a single-file HTML experience.

**Status:** polished · `nature` `rhythm-timing` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/bioluminescent-firefly-pulse/prompt.md) · [extended](prompts/games/bioluminescent-firefly-pulse/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/bioluminescent-firefly-pulse/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.5s | 356s | 6 | [open](prompts/games/bioluminescent-firefly-pulse/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/bioluminescent-firefly-pulse/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 291ms | 140s | 5 | [open](prompts/games/bioluminescent-firefly-pulse/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cathedral Catapult Siege

Tactile medieval siege: drag to tension a sling, release to launch stone. Over-tension snaps rope; hit castle gates for score. Canvas 2D physics toy.

**Status:** polished · `physics` `trajectory` `catapult` `canvas2d` `state-stack` `game` `toybox-physics` `tactile` `mechanical` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/catapult-kinetic-launch/prompt.md) · [extended](prompts/games/catapult-kinetic-launch/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/catapult-kinetic-launch/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 20s | 206s | 2 | [open](prompts/games/catapult-kinetic-launch/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 293ms | 265s | — | — |

---

### Circuit Breaker Arc Timing

High-stakes timing game: close breakers when the oscillating electric arc is shortest. Industrial aesthetic, 5 circuits, precision scoring.

**Status:** polished · `industrial` `rhythm-timing` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/circuit-breaker-arc-timing/prompt.md) · [extended](prompts/games/circuit-breaker-arc-timing/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/circuit-breaker-arc-timing/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.9s | 469s | 8 | [open](prompts/games/circuit-breaker-arc-timing/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 219ms | 192s | — | — |

---

### Kaskade — Domino Cascade Chain

Place dominoes to bridge start-to-goal across obstacles. Rigid-body toppling, spacing matters, 60s per level. Spacebar triggers the cascade.

**Status:** polished · `physics` `chain-reaction` `canvas2d` `state-stack` `game` `toybox-physics` `toppling` `spatial-puzzle` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/games/domino-cascade-chain/prompt.md) · [extended](prompts/games/domino-cascade-chain/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 208ms | 192s | — | — |

---

### Ferromagnetic Flux

Guide a steel ball to a goal by placing magnets that visualize real-time magnetic field lines. Drag to place, rotate to steer. Fail if the ball hits red hazards or exits bounds.

**Status:** polished · `canvas2d` `physics` `spatial-puzzle` `magnetism` `state-stack` `game` `field-lines` `vector-math` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/ferromagnetic-plate-magnetism/prompt.md) · [extended](prompts/games/ferromagnetic-plate-magnetism/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/ferromagnetic-plate-magnetism/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.5s | 440s | 8 | [open](prompts/games/ferromagnetic-plate-magnetism/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/ferromagnetic-plate-magnetism/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 181s | 4 | [open](prompts/games/ferromagnetic-plate-magnetism/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sluice Gate

Toggle sluice gates to route particle water into basins before supply runs dry — let it touch the red contamination zone and the run ends.

**Status:** polished · `fluid-sim` `canvas2d` `state-stack` `game` `toybox-physics` `puzzle` `particle-system` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/games/fluid-dam-break-routing/prompt.md) · [extended](prompts/games/fluid-dam-break-routing/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 220ms | 147s | — | — |

---

### Syncthron Drive

Engage a sliding gear exactly when teeth align with rotating drivers. Misalignment grinds the shaft. Reach 5000 RPM to win.

**Status:** polished · `canvas2d` `rhythm-timing` `mechanical` `precision` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/gear-shift-syncthron/prompt.md) · [extended](prompts/games/gear-shift-syncthron/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/gear-shift-syncthron/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.0s | 531s | 6 | [open](prompts/games/gear-shift-syncthron/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 223ms | 237s | — | — |

---

### Marble Run Architect

Draw smooth white tracks to guide glass marbles into swaying collection cups. Avoid red shatter obstacles and moving blockers. Fail if marbles fall off-screen or shatter.

**Status:** polished · `physics` `canvas2d` `state-stack` `game` `drawing` `toybox` `tactile` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/glass-marble-rail-drag/prompt.md) · [extended](prompts/games/glass-marble-rail-drag/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/glass-marble-rail-drag/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.1s | 203s | 6 | [open](prompts/games/glass-marble-rail-drag/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/glass-marble-rail-drag/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 127s | 5 | [open](prompts/games/glass-marble-rail-drag/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Needle Gyro

Tap once to brake a spinning gyroscope disc so its needle stops inside the gold target arc. Three shattered jewel bearings end the run; ten instruments of increasing speed and narrowness test your timing.

**Status:** polished · `canvas2d` `state-stack` `game` `precision` `tapping` `mechanical` `horology` `arcade` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/games/gyroscope-needle-thread/prompt.md) · [extended](prompts/games/gyroscope-needle-thread/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 152ms | 140s | — | — |

---

### Gimbal Lock

Rotate gimbals to align a laser with a moving target; fight precession and RPM decay to keep the beam steady.

**Status:** polished · `3d-math` `rotation` `physics` `gyroscope` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/gyroscopic-precession/prompt.md) · [extended](prompts/games/gyroscopic-precession/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/gyroscopic-precession/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 7.2s | 507s | 6 | [open](prompts/games/gyroscopic-precession/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 206ms | 193s | — | — |

---

### Pulse Fix

Defibrillate the arrhythmia. Click precisely on the QRS spike to stabilize the ECG line. Miss the beat, and the patient flatlines.

**Status:** polished · `canvas2d` `rhythm-timing` `medical` `pattern-recognition` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/heartbeat-defibrillator/prompt.md) · [extended](prompts/games/heartbeat-defibrillator/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/heartbeat-defibrillator/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.0s | 450s | 7 | [open](prompts/games/heartbeat-defibrillator/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/heartbeat-defibrillator/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 201s | 6 | [open](prompts/games/heartbeat-defibrillator/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hydraulic Clutch Torque Sync

Hold space to build hydraulic pressure against a spinning flywheel. Release at peak to shift gears. Shear teeth if timing is off. Reach 5000 RPM.

**Status:** polished · `industrial` `rhythm-timing` `canvas2d` `state-stack` `game` `fluid-dynamics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/hydraulic-clutch-torque-sync/prompt.md) · [extended](prompts/games/hydraulic-clutch-torque-sync/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/hydraulic-clutch-torque-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 7.4s | 333s | 8 | [open](prompts/games/hydraulic-clutch-torque-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/hydraulic-clutch-torque-sync/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 184ms | 126s | 5 | [open](prompts/games/hydraulic-clutch-torque-sync/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hydrostatic Lock Drag

A tactile industrial simulation where players balance water pressure using three heavy valve handles. Manage inflow spikes and debris while keeping the tank within safe limits for 60 seconds.

**Status:** polished · `physics` `fluid-sim` `canvas2d` `state-stack` `game` `toybox-physics` `drag-to-pour` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/hydrostatic-lock-drag/prompt.md) · [extended](prompts/games/hydrostatic-lock-drag/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/hydrostatic-lock-drag/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 32s | 215s | 8 | [open](prompts/games/hydrostatic-lock-drag/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 254ms | 280s | — | — |

---

### Ink Bleed Circuit

Ink Bleed Circuit: A Canvas 2D puzzle where wet ink bleeds into procedural paper. Draw paths, time your 'Dry' action to freeze ink before it hits waste zones. Industrial minimalism, single-file HTML/JS.

**Status:** polished · `canvas2d` `fluid-sim` `puzzle` `logic` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/ink-bleed-maze-circuit/prompt.md) · [extended](prompts/games/ink-bleed-maze-circuit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/ink-bleed-maze-circuit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.1s | 260s | 7 | [open](prompts/games/ink-bleed-maze-circuit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/ink-bleed-maze-circuit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 186s | 3 | [open](prompts/games/ink-bleed-maze-circuit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Laser Alignment Pulse Lock

A precision timing game where you fire laser pulses into a vibrating crystal lattice. Hit the exact resonance phase to pass light; miss to shatter the crystal.

**Status:** polished · `optics` `rhythm-timing` `canvas2d` `state-stack` `game` `sci-fi` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/laser-alignment-pulse-lock/prompt.md) · [extended](prompts/games/laser-alignment-pulse-lock/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/laser-alignment-pulse-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 1.2s | 197s | 7 | [open](prompts/games/laser-alignment-pulse-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 237ms | 208s | — | — |

---

### Harmonic Chorus

Adjust pendulum length to match resonant frequency of glass targets. Release to swing; correct timing shatters glass. Fail on mismatch or timeout.

**Status:** polished · `acoustics` `pendulum` `resonance` `physics` `canvas2d` `state-stack` `toybox-physics` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/pendulum-wave-sync/prompt.md) · [extended](prompts/games/pendulum-wave-sync/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/pendulum-wave-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.7s | 450s | 9 | [open](prompts/games/pendulum-wave-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 268ms | 200s | — | — |

---

### Vault Clearance

Hold to load the pole's elastic potential, release at peak flex to launch. Rotate mid-air to clear the bar. Miss the timing, snap the pole or knock the bar.

**Status:** polished · `canvas2d` `physics` `trajectory` `athletics` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/pole-vault-kinetic-transfer/prompt.md) · [extended](prompts/games/pole-vault-kinetic-transfer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/pole-vault-kinetic-transfer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 6.2s | 415s | 6 | [open](prompts/games/pole-vault-kinetic-transfer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 244ms | 236s | — | — |

---

### Pressure Hull Weld

Hold pointer to weld seams on a deep-sea hull; release precisely at seam end or the bead overheats and pops the pressure vessel. Five depth tiers, three seams each — one button, escalating dread.

**Status:** polished · `canvas2d` `state-stack` `game` `precision` `hold-to-charge` `deep-sea` `industrial` `arcade` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/games/pressure-hull-weld-seal/prompt.md) · [extended](prompts/games/pressure-hull-weld-seal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 180ms | 150s | — | — |

---

### Satellite Orbit Sync

A rhythm-timing game where players drop data packets from orbiting satellites into a pulsing receiver window. Requires precise anticipation of orbital position and window phase to transfer 100GB of data before 5…

**Status:** polished · `space` `rhythm-timing` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/satellite-orbit-sync-link/prompt.md) · [extended](prompts/games/satellite-orbit-sync-link/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/satellite-orbit-sync-link/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.8s | 425s | 3 | [open](prompts/games/satellite-orbit-sync-link/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 302ms | 203s | — | — |

---

### Sawblade Kerf Lock

Industrial rhythm game: sync sawblade teeth to guide marks. Manage RPM and wobble to cut 10 boards. Single-file HTML/CSS/JS.

**Status:** polished · `rhythm-timing` `industrial` `precision` `canvas2d` `woodworking` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/sawblade-kerf-lock/prompt.md) · [extended](prompts/games/sawblade-kerf-lock/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/sawblade-kerf-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.5s | 243s | 8 | [open](prompts/games/sawblade-kerf-lock/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/sawblade-kerf-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 359ms | 181s | 5 | [open](prompts/games/sawblade-kerf-lock/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Seismograph Pulse Filter

A precision timing game where players filter seismic noise to isolate earthquake pulses using a single-click mechanic on a dark oscilloscope interface.

**Status:** polished · `data-viz` `rhythm-timing` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/seismograph-pulse-filter/prompt.md) · [extended](prompts/games/seismograph-pulse-filter/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/seismograph-pulse-filter/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 2.8s | 233s | 8 | [open](prompts/games/seismograph-pulse-filter/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/seismograph-pulse-filter/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 132s | 5 | [open](prompts/games/seismograph-pulse-filter/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Echo Chamber Sync

Build 'Echo Chamber Sync', a single-file HTML5 Canvas sonar timing game. Tap to emit expanding rings, hitting targets within tight tolerance while avoiding noise hazards. Features responsive desktop/mobile controls,…

**Status:** polished · `canvas2d` `rhythm-timing` `sonar` `audio-visual` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/sonar-pulse-echo-sync/prompt.md) · [extended](prompts/games/sonar-pulse-echo-sync/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/sonar-pulse-echo-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 6.0s | 485s | 8 | [open](prompts/games/sonar-pulse-echo-sync/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 283ms | 207s | — | — |

---

### Coil Drop

Drop weighted spheres onto a tower of Hooke's-law spring platforms — every landing sends shockwaves through the stack. Keep it stable or watch it topple.

**Status:** polished · `physics` `stacking` `canvas2d` `state-stack` `game` `toybox-physics` `oscillation` `hooke-law` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/games/spring-stack-elasticity/prompt.md) · [extended](prompts/games/spring-stack-elasticity/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 212ms | 168s | — | — |

---

### Tensile Integrity

Build truss bridges with rigid-body physics. Place nodes, connect beams, test against wind and traffic. Fail if stress exceeds yield. Score based on efficiency and stability.

**Status:** polished · `physics` `engineering` `rigid-body` `construction` `canvas2d` `state-stack` `game` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/suspension-bridge-tension/prompt.md) · [extended](prompts/games/suspension-bridge-tension/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/suspension-bridge-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 2.9s | 419s | 9 | [open](prompts/games/suspension-bridge-tension/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/suspension-bridge-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 184s | 6 | [open](prompts/games/suspension-bridge-tension/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Holdfast Tug

Hold pointer to wind cable taut against a snapping threshold; release at peak tension to fling a counterweight into a moving socket. Overwind and the rope snaps—run over.

**Status:** polished · `canvas2d` `physics` `game` `toybox-physics` `state-stack` `timing` `mechanical` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/games/tug-of-war-rope-physics/prompt.md) · [extended](prompts/games/tug-of-war-rope-physics/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 171ms | 113s | — | — |

---

### Turbine Blade Cutoff

High-precision rhythm game: trim spinning turbine blades with a laser at exact alignment. Single-file HTML5 Canvas, industrial aesthetic, progressive difficulty.

**Status:** polished · `aviation` `rhythm-timing` `canvas2d` `state-stack` `game` `precision` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/games/turbine-blade-cutoff/prompt.md) · [extended](prompts/games/turbine-blade-cutoff/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/games/turbine-blade-cutoff/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 5.0s | 364s | 8 | [open](prompts/games/turbine-blade-cutoff/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/games/turbine-blade-cutoff/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 158s | 5 | [open](prompts/games/turbine-blade-cutoff/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Assets

### Baroque Gilded Framing Kit

Production-grade 2D game kit featuring 16 ornate UI frames with simulated tarnish-to-gold material states. Includes scrollwork, drop shadows, and interactive polish mechanics.

**Status:** polished · `game-kit` `ui` `vintage` `luxury` `decorative` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/baroque-gilded-framing-kit/prompt.md) · [extended](prompts/assets/baroque-gilded-framing-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/baroque-gilded-framing-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.7s | 343s | 6 | [open](prompts/assets/baroque-gilded-framing-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/baroque-gilded-framing-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 497s | 3 | [open](prompts/assets/baroque-gilded-framing-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Bone Marrow Necro-Bloom Kit

14-asset dark-fantasy game kit: skeletal forms overgrown with bioluminescent flora. Growth-phase slider morphs every sprite from bare bone to full necro-bloom across three states, rendered at 64px on Canvas2D.

**Status:** polished · `game-kit` `2d` `body-horror` `botanical` `dark-fantasy` `assets` `canvas2d` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/bone-marrow-necro-bloom-kit/prompt.md) · [extended](prompts/assets/bone-marrow-necro-bloom-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/bone-marrow-necro-bloom-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.4s | 445s | 2 | [open](prompts/assets/bone-marrow-necro-bloom-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Botanical Terrarium Kit

High-fidelity 3D Botanical Terrarium Kit with morphing plants, realistic glass, and procedural textures in a single-file HTML studio.

**Status:** polished · `3d` `gltf-hero` `nature` `foliage` `procedural` `environment` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/botanical-terrarium-kit/prompt.md) · [extended](prompts/assets/botanical-terrarium-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/botanical-terrarium-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 30s | 307s | 2 | [open](prompts/assets/botanical-terrarium-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/botanical-terrarium-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 333s | 2 | [open](prompts/assets/botanical-terrarium-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Brine Station Kit

Cohesive saline-industrial game kit: player diver, hazards, pickups, HUD plates, and VFX in one visual language with atlas download.

**Status:** draft · `game-kit` `2d` `kit` `game-kit-cohesion` `assets` `canvas2d`

[prompt](prompts/assets/brine-station-kit/prompt.md) · [extended](prompts/assets/brine-station-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/brine-station-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 1.6s | 314s | 8 | [open](prompts/assets/brine-station-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/brine-station-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 736ms | 489s | 5 | [open](prompts/assets/brine-station-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Brutalist Concrete Megawalker

Board-formed concrete mech family — raw formwork grain, exposed rebar joints, hydraulic pistons. Orbit viewer with GLB export for strategy/tactics games.

**Status:** polished · `3d` `gltf-hero` `mech` `brutalist` `concrete` `assets` `threejs` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/brutalist-concrete-megawalker/prompt.md) · [extended](prompts/assets/brutalist-concrete-megawalker/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/brutalist-concrete-megawalker/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 3.8s | 258s | 2 | [open](prompts/assets/brutalist-concrete-megawalker/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Chronograph Mech Sprites

Production 2D chronograph-mech atlas: bevelled steel hero cycles, props, VFX bursts, and UI plate with filmstrip viewer plus PNG/SVG download.

**Status:** draft · `2d` `sprites` `atlas` `sprite-production` `assets` `canvas2d`

[prompt](prompts/assets/chronograph-mech-sprites/prompt.md) · [extended](prompts/assets/chronograph-mech-sprites/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/chronograph-mech-sprites/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.0s | 289s | 6 | [open](prompts/assets/chronograph-mech-sprites/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/chronograph-mech-sprites/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 732ms | 328s | 6 | [open](prompts/assets/chronograph-mech-sprites/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Clockwork Automata Kit

High-fidelity single-file HTML studio for generating and previewing procedural clockwork automata sprites with blueprint aesthetics.

**Status:** polished · `2d` `sprites` `atlas` `steampunk` `mechanical` `assets` `canvas2d` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/clockwork-automata-kit/prompt.md) · [extended](prompts/assets/clockwork-automata-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/clockwork-automata-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 4.3s | 369s | 1 | [open](prompts/assets/clockwork-automata-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/clockwork-automata-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 445s | 1 | [open](prompts/assets/clockwork-automata-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Copper Sulfide Tarnish Plate

High-fidelity 3D asset studio for copper plates with dynamic sulfide tarnish, featuring GLB/SVG export and procedural weathering.

**Status:** polished · `3d` `patina` `copper` `weathering` `pbr` `procedural` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/copper-sulfide-tarnish-plate/prompt.md) · [extended](prompts/assets/copper-sulfide-tarnish-plate/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/copper-sulfide-tarnish-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 4.9s | 264s | 1 | [open](prompts/assets/copper-sulfide-tarnish-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/copper-sulfide-tarnish-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 313s | 1 | [open](prompts/assets/copper-sulfide-tarnish-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Coral Cathedral Organism

Authored 3D coral-cathedral mesh family with calcareous ribbing, polyp bioluminescence, and erosion strata — orbit viewer with cross-section clip plane, GLB + PNG atlas download.

**Status:** polished · `3d` `gltf-hero` `coral` `architecture` `bioluminescence` `erosion` `assets` `threejs` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/coral-cathedral-organism/prompt.md) · [extended](prompts/assets/coral-cathedral-organism/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/coral-cathedral-organism/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 4.0s | 399s | 2 | [open](prompts/assets/coral-cathedral-organism/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Abyssal Trench Kit

High-fidelity single-file Asset Studio for 'Abyssal Trench Kit', featuring procedural 2D game assets, sonar interactions, and atlas generation.

**Status:** polished · `game-kit` `2d` `underwater` `bioluminescence` `assets` `canvas2d` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/deep-ocean-abyss-kit/prompt.md) · [extended](prompts/assets/deep-ocean-abyss-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/deep-ocean-abyss-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 33s | 320s | 8 | [open](prompts/assets/deep-ocean-abyss-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/deep-ocean-abyss-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 395s | 6 | [open](prompts/assets/deep-ocean-abyss-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Deep Sea Angler

ABYSS LURE: A high-fidelity 2D bioluminescent asset studio. Features cursor-driven lighting, procedural anglerfish anatomy, and functional PNG/SVG export tools in a single-file HTML/CSS/JS environment.

**Status:** polished · `2d` `creature` `assets` `canvas2d` `light` `horror` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/deep-sea-angler/prompt.md) · [extended](prompts/assets/deep-sea-angler/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/deep-sea-angler/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.9s | 321s | 8 | [open](prompts/assets/deep-sea-angler/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/deep-sea-angler/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 324s | 4 | [open](prompts/assets/deep-sea-angler/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Rust & Corrosion Erosion Kit

OXIDE YIELD: A 2D game asset studio with a real-time oxidation slider morphing 16 sprites from clean steel to deep corrosion. Includes procedural rust layering, filmstrip viewer, and PNG/SVG export tools.

**Status:** polished · `game-kit` `2d` `industrial` `decay` `hazard` `canvas2d` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/ferrous-rust-erosion-kit/prompt.md) · [extended](prompts/assets/ferrous-rust-erosion-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/ferrous-rust-erosion-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 31s | 333s | 1 | [open](prompts/assets/ferrous-rust-erosion-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/ferrous-rust-erosion-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 423s | 1 | [open](prompts/assets/ferrous-rust-erosion-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Lacquered Samurai Armor

12-piece urushi-lacquered samurai armor family with gold-leaf kintsugi seams — orbit viewer, exploded assembly, pristine/damaged toggle, GLB + PNG export.

**Status:** polished · `3d` `gltf-hero` `armor` `japanese` `lacquer` `assets` `threejs` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/lacquered-samurai-armor/prompt.md) · [extended](prompts/assets/lacquered-samurai-armor/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/lacquered-samurai-armor/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 5.4s | 374s | 3 | [open](prompts/assets/lacquered-samurai-armor/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Lacustris Amphibian Warband

14-item amphibian tactical kit at 64px: wet-specular skin shader, bioluminescent wart clusters, webbed-limb silhouettes unified across warriors, hazards, props, UI glyphs, and ink-cloud VFX. Filmstrip viewer with PNG…

**Status:** polished · `game-kit` `2d` `amphibian` `tactical` `wet-skin` `assets` `canvas2d` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/lacustris-amphibian-warband/prompt.md) · [extended](prompts/assets/lacustris-amphibian-warband/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/lacustris-amphibian-warband/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 7.2s | 337s | 2 | [open](prompts/assets/lacustris-amphibian-warband/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Lithium Cathode Plate

Industrial battery sprite studio: procedural brushed aluminum plates, voltage-driven lithium glow, Canvas 2D rendering, real-time slider interaction, and atlas downloads.

**Status:** polished · `2d` `sprites` `atlas` `sci-fi` `energy` `assets` `canvas2d` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/lithium-cathode-plate/prompt.md) · [extended](prompts/assets/lithium-cathode-plate/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/lithium-cathode-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 18s | 315s | 7 | [open](prompts/assets/lithium-cathode-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/lithium-cathode-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 371s | 3 | [open](prompts/assets/lithium-cathode-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Magnetic Levitation Core

Build a single-file HTML asset studio for 'Magnetic Levitation Core', a 3D sci-fi pack with 4 levitating artifacts, animated field lines, and GLB export.

**Status:** polished · `3d` `gltf` `sci-fi` `levitation` `animated` `energy` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/magnetic-levitation-core/prompt.md) · [extended](prompts/assets/magnetic-levitation-core/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/magnetic-levitation-core/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.6s | 313s | 2 | [open](prompts/assets/magnetic-levitation-core/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/magnetic-levitation-core/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 253s | 2 | [open](prompts/assets/magnetic-levitation-core/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Monochrome Noir Detective

A single-file HTML Asset Studio for a 2D Monochrome Noir Detective game kit, featuring SVG silhouettes, noir aesthetics, and interactive viewer features.

**Status:** polished · `2d` `silhouette` `noir` `high-contrast` `dramatic` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/monochrome-noir-detective-kit/prompt.md) · [extended](prompts/assets/monochrome-noir-detective-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/monochrome-noir-detective-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 4.7s | 277s | 8 | [open](prompts/assets/monochrome-noir-detective-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/monochrome-noir-detective-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 480s | 4 | [open](prompts/assets/monochrome-noir-detective-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Obsidian Volcano Ritual Kit

16-item obsidian sprite kit: carved-stone bevels, magma underlight, bone-white ritual inlays. Filmstrip viewer with idle playback, PNG atlas + SVG download.

**Status:** polished · `game-kit` `2d` `volcanic` `ritual` `obsidian` `assets` `canvas2d` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/obsidian-volcano-ritual-kit/prompt.md) · [extended](prompts/assets/obsidian-volcano-ritual-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/obsidian-volcano-ritual-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.5s | 398s | 4 | [open](prompts/assets/obsidian-volcano-ritual-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Orbital Relay Module

Filmic low/mid-poly orbital relay GLB family with PBR materials, orbit studio viewer, and one-click GLB download for game engines.

**Status:** draft · `3d` `gltf` `gltf-hero` `assets` `threejs` `pbr`

[prompt](prompts/assets/orbital-relay-module/prompt.md) · [extended](prompts/assets/orbital-relay-module/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/orbital-relay-module/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 1.2s | 227s | 2 | [open](prompts/assets/orbital-relay-module/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/orbital-relay-module/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 243s | 2 | [open](prompts/assets/orbital-relay-module/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ossuary Bone Covenant

Production bone-material game kit: skeleton warrior, undead foes, crypt props, rune UI plates, and necrotic VFX — all rendered in ivory/amber calcite with marrow-luminescence glow. Filmstrip viewer, PNG atlas + SVG…

**Status:** polished · `game-kit` `2d` `dark-fantasy` `bone` `skeleton` `assets` `canvas2d` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/ossuary-bone-covenant-kit/prompt.md) · [extended](prompts/assets/ossuary-bone-covenant-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/ossuary-bone-covenant-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 9.5s | 446s | 5 | [open](prompts/assets/ossuary-bone-covenant-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Pneumatic Piston

AIR DRIVE: A high-fidelity 2D industrial machinery asset studio. Features pistons, valves, and gauges with Canvas2D animations, material depth, and export tools.

**Status:** polished · `2d` `industrial` `assets` `canvas2d` `mechanical` `physics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/pneumatic-piston/prompt.md) · [extended](prompts/assets/pneumatic-piston/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/pneumatic-piston/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 16s | 367s | 2 | [open](prompts/assets/pneumatic-piston/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/pneumatic-piston/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.3s | 395s | 2 | [open](prompts/assets/pneumatic-piston/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Retro-Futuristic Arcade Kit

Build a single-file HTML asset studio for 'PIXEL PULSE', a retro-futuristic 2D game kit with 16 procedural assets, CRT effects, and download functionality.

**Status:** polished · `2d` `game-kit` `retro` `arcade` `pixel-art` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/retro-futuristic-arcade-kit/prompt.md) · [extended](prompts/assets/retro-futuristic-arcade-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/retro-futuristic-arcade-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 18s | 285s | 1 | [open](prompts/assets/retro-futuristic-arcade-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/retro-futuristic-arcade-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 418s | 7 | [open](prompts/assets/retro-futuristic-arcade-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Slag Foundry Golem Kit

Production 2D game kit: molten-iron golem hero, 3 enemies, 4 props, UI plates, and VFX — all cast from one crucible-metal vocabulary with forge-glow rim lighting. Filmstrip viewer + PNG atlas download.

**Status:** polished · `game-kit` `2d` `foundry` `molten-metal` `industrial` `assets` `canvas2d` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/assets/slag-foundry-golem-kit/prompt.md) · [extended](prompts/assets/slag-foundry-golem-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/slag-foundry-golem-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 5.8s | 236s | 4 | [open](prompts/assets/slag-foundry-golem-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Tectonic Plate Fracture

Build a single-file HTML asset studio for 'GEO-SHIFT: Tectonic Plate Fracture', a 2D game-kit pack. The interface must feel like a geological survey terminal. Use Oswald for headers and Source Code Pro for data. The…

**Status:** polished · `game-kit` `geology` `2d` `assets` `tileset` `procedural` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/tectonic-plate-fracture/prompt.md) · [extended](prompts/assets/tectonic-plate-fracture/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/tectonic-plate-fracture/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 16s | 361s | 8 | [open](prompts/assets/tectonic-plate-fracture/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/tectonic-plate-fracture/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 281s | 6 | [open](prompts/assets/tectonic-plate-fracture/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Volcanic Geothermal Kit

Build a single-file HTML asset studio for the 'Volcanic Geothermal Kit' (MAGMA CORE). This is a 2D game kit, not a landing page. The interface must display a cohesive production set: 3 animated lava flow tiles…

**Status:** polished · `2d` `game-kit` `volcanic` `lava` `destruction` `assets` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/assets/volcanic-geothermal-kit/prompt.md) · [extended](prompts/assets/volcanic-geothermal-kit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/assets/volcanic-geothermal-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.3s | 429s | 8 | [open](prompts/assets/volcanic-geothermal-kit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/assets/volcanic-geothermal-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 382s | 3 | [open](prompts/assets/volcanic-geothermal-kit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Webgl

### Aeolian Dune Field

Continuous barchan dune heightmap mesh where horizontal drag rotates wind vector 0–360°, recomputing horn elongation and slip-face steepening in real-time via fragment-shader erosion — stark overhead sun, matte ochre…

**Status:** polished · `raw-webgl` `heightmap` `procedural-terrain` `wind-simulation` `glsl` `parameter-scrub` `single-file-html` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/webgl/aeolian-dune-field-simulation/prompt.md) · [extended](prompts/webgl/aeolian-dune-field-simulation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/aeolian-dune-field-simulation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 188s | 2 | [open](prompts/webgl/aeolian-dune-field-simulation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Titanium Oxide Bloom

A single curved titanium plate under studio lighting. Scrubbing temperature (200–600°C) drives a custom thin-film interference shader, physically simulating oxide layer growth from bare metal to peacock blue.

**Status:** polished · `three-js` `pbr` `thin-film-interference` `webgl-shader` `color-space` `parameter-scrub` `single-file-html` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/annealed-titanium-iridescence/prompt.md) · [extended](prompts/webgl/annealed-titanium-iridescence/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/annealed-titanium-iridescence/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 11s | 86s | 3 | [open](prompts/webgl/annealed-titanium-iridescence/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/annealed-titanium-iridescence/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 144s | 1 | [open](prompts/webgl/annealed-titanium-iridescence/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Polar Veil

Interactive 3D aurora curtain built with vertex-displaced planes and additive blending, simulating solar wind intensity through color-shifting noise fields.

**Status:** polished · `webgl` `vertex-displacement` `additive-blending` `glsl` `three-js` `atmospheric` `noise-shaders` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/aurora-borealis-shader-veil/prompt.md) · [extended](prompts/webgl/aurora-borealis-shader-veil/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/aurora-borealis-shader-veil/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.8s | 308s | 2 | [open](prompts/webgl/aurora-borealis-shader-veil/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/aurora-borealis-shader-veil/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 110s | 2 | [open](prompts/webgl/aurora-borealis-shader-veil/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Bismuth Dendrite Growth

Interactive WebGL bismuth dendrite growth simulation with iridescent shaders and cooling rate controls.

**Status:** polished · `three-js` `instanced-mesh` `vertex-displacement` `iridescence` `crystal-growth` `parametric` `webgl` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/bismuth-crystal-dendrite-growth/prompt.md) · [extended](prompts/webgl/bismuth-crystal-dendrite-growth/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/bismuth-crystal-dendrite-growth/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 6.8s | 302s | 4 | [open](prompts/webgl/bismuth-crystal-dendrite-growth/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/bismuth-crystal-dendrite-growth/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 183s | 2 | [open](prompts/webgl/bismuth-crystal-dendrite-growth/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Lab Trap

Photorealistic WebGL study of a borosilicate bubble trap with interactive liquid level simulation, focusing on accurate refraction and caustics.

**Status:** polished · `three-js` `r3f` `refraction` `caustics` `glass` `scientific` `microscope` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/borosilicate-bubble-trap-study/prompt.md) · [extended](prompts/webgl/borosilicate-bubble-trap-study/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/borosilicate-bubble-trap-study/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 7.7s | 288s | 2 | [open](prompts/webgl/borosilicate-bubble-trap-study/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/borosilicate-bubble-trap-study/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 947ms | 143s | 1 | [open](prompts/webgl/borosilicate-bubble-trap-study/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Nave Light

Ray-marched volumetric godrays pierce clerestory windows into a cathedral nave; scroll advances camera along Z-axis through layered fog, dust motes drifting in beam cones with Brownian jitter.

**Status:** polished · `three-js` `volumetric-lighting` `godrays` `raymarching` `atmospheric-scattering` `camera-glide` `glsl` `webgl` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/webgl/cathedral-nave-volumetric-godray/prompt.md) · [extended](prompts/webgl/cathedral-nave-volumetric-godray/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/cathedral-nave-volumetric-godray/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 3.2s | 99s | 1 | [open](prompts/webgl/cathedral-nave-volumetric-godray/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Topological Chiral Ribbon

A raw WebGL parametric surface morphing between Mobius and hyperbolic paraboloid states via vertex shader scrubbing, revealing Gaussian curvature through Fresnel-shifted chiral coloring.

**Status:** polished · `webgl` `topology` `vertex-shader` `parametric-surface` `geometry` `math-art` `raw-webgl` `sdf` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/chiral-mobius-strip-ribbon/prompt.md) · [extended](prompts/webgl/chiral-mobius-strip-ribbon/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/chiral-mobius-strip-ribbon/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.1s | 272s | 1 | [open](prompts/webgl/chiral-mobius-strip-ribbon/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/chiral-mobius-strip-ribbon/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 107s | 2 | [open](prompts/webgl/chiral-mobius-strip-ribbon/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cirrus Altitude Pan

Raymarched Mie/Rayleigh scattering through three stacked cloud decks; scroll drives camera altitude from stratosphere down through cirrus, altostrat, and cumulonimbus layers — each dissolving from opaque to…

**Status:** polished · `raw-webgl` `raymarching` `volumetric-fog` `mie-scattering` `camera-glide` `glsl` `single-file-html` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/webgl/cirrus-stratosphere-altitude-pan/prompt.md) · [extended](prompts/webgl/cirrus-stratosphere-altitude-pan/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/cirrus-stratosphere-altitude-pan/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.4s | 127s | 2 | [open](prompts/webgl/cirrus-stratosphere-altitude-pan/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Reef Acoustic

An underwater voxel reef where low-frequency audio bands drive coral extrusion. Subsurface scattering and volumetric caustics create a living, breathing ecosystem from sound data.

**Status:** polished · `r3f` `audio-reactive` `procedural-terrain` `volumetric-fog` `camera-orbit` `webgl` `lighting-study` `subsurface-scattering` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/coral-reef-voxel-symphony/prompt.md) · [extended](prompts/webgl/coral-reef-voxel-symphony/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/coral-reef-voxel-symphony/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.9s | 182s | 4 | [open](prompts/webgl/coral-reef-voxel-symphony/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/coral-reef-voxel-symphony/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 219s | 1 | [open](prompts/webgl/coral-reef-voxel-symphony/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Deltaic Fractal Erosion

Real-time recursive heightmap shader carving river deltas. Slider controls viscosity, altering channel depth and flow dynamics in a navigable 3D landscape.

**Status:** polished · `webgl` `three-js` `r3f` `heightmap` `glsl` `erosion` `procedural-terrain` `camera-orbit` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/fractal-deltaic-erosion-mesh/prompt.md) · [extended](prompts/webgl/fractal-deltaic-erosion-mesh/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/fractal-deltaic-erosion-mesh/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.3s | 243s | 1 | [open](prompts/webgl/fractal-deltaic-erosion-mesh/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/fractal-deltaic-erosion-mesh/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 131s | 2 | [open](prompts/webgl/fractal-deltaic-erosion-mesh/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hand-Blown Glass Expansion

A refractive glass bubble floats in void. Drag to stretch it like hot taffy—walls thin, caustics shift, light bends. Pure material study, no UI chrome.

**Status:** polished · `webgl` `three-js` `refraction` `glass-shader` `viscosity` `deformation` `caustics` `hand-craft` `single-file-html` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/hand-blown-glass-bubble-expansion/prompt.md) · [extended](prompts/webgl/hand-blown-glass-bubble-expansion/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/hand-blown-glass-bubble-expansion/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 25s | 88s | 2 | [open](prompts/webgl/hand-blown-glass-bubble-expansion/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/hand-blown-glass-bubble-expansion/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 138s | 2 | [open](prompts/webgl/hand-blown-glass-bubble-expansion/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Laser Interference Pattern

A full-screen WebGL simulation of two coherent light sources creating shifting moiré patterns and standing waves via accurate wave superposition math in a fragment shader.

**Status:** polished · `webgl` `interference` `wave-sim` `optics` `fragment-shader` `abstract` `three-js` `raw-shader` `physics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/holographic-interference-plate/prompt.md) · [extended](prompts/webgl/holographic-interference-plate/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/holographic-interference-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 2.7s | 166s | 9 | [open](prompts/webgl/holographic-interference-plate/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/holographic-interference-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 970ms | 81s | 2 | [open](prompts/webgl/holographic-interference-plate/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ink Dissolve

GPU-accelerated Navier-Stokes fluid simulation. Drag mouse to inject sumi ink into water, creating real-time turbulent diffusion and alpha-blended patterns.

**Status:** polished · `fluid-simulation` `navier-stokes` `fragment-shader` `three-js` `sumi` `reaction-diffusion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/ink-in-water-shader-simulation/prompt.md) · [extended](prompts/webgl/ink-in-water-shader-simulation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/ink-in-water-shader-simulation/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.4s | 324s | 1 | [open](prompts/webgl/ink-in-water-shader-simulation/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 231ms | 122s | — | — |

---

### Karst Sinkhole Collapse

A brutalist geotechnical simulation where voxel-based limestone collapses into a void, revealing internal cavern networks through honest geometry and stark lighting.

**Status:** polished · `three-js` `voxel-removal` `csg` `procedural-terrain` `geotechnical` `camera-orbit` `pbr-stone` `ambient-occlusion` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/karst-sinkhole-formation/prompt.md) · [extended](prompts/webgl/karst-sinkhole-formation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/karst-sinkhole-formation/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.6s | 137s | 2 | [open](prompts/webgl/karst-sinkhole-formation/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/karst-sinkhole-formation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 188s | 2 | [open](prompts/webgl/karst-sinkhole-formation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Lattice City Fabric

Procedural city block where wireframes solidify into instanced buildings. Scrub density to extrude or collapse masses, revealing raw urban geometry.

**Status:** polished · `webgl` `three-js` `instanced-mesh` `procedural-generation` `urban-design` `wireframe` `parameter-scrub` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/lattice-city-block-generator/prompt.md) · [extended](prompts/webgl/lattice-city-block-generator/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/lattice-city-block-generator/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.3s | 245s | 2 | [open](prompts/webgl/lattice-city-block-generator/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/lattice-city-block-generator/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.1s | 113s | 2 | [open](prompts/webgl/lattice-city-block-generator/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ferro Fluid

High-gloss liquid chrome sphere morphing from smooth to spiked via mouse-controlled magnetic vertex displacement and dynamic environment mapping.

**Status:** polished · `vertex-displacement` `liquid-metal` `environment-mapping` `magnetic-field` `three-js` `glossy` `shader-craft` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/liquid-metal-morphing-vertex/prompt.md) · [extended](prompts/webgl/liquid-metal-morphing-vertex/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/liquid-metal-morphing-vertex/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.1s | 197s | 1 | [open](prompts/webgl/liquid-metal-morphing-vertex/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/liquid-metal-morphing-vertex/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 103s | 2 | [open](prompts/webgl/liquid-metal-morphing-vertex/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Molten Bronze Solidification

A raw WebGL shader simulation of molten bronze cooling into solid metal. The hero is the phase-change material itself, reacting to user-controlled cooling rates. Interaction: Parameter scrub (cooling speed).

**Status:** polished · `webgl` `three-js` `pbr` `metallurgy` `phase-change` `thermal-simulation` `shader-craft` `cooling-curve` `single-file` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/melted-bronze-cool-down/prompt.md) · [extended](prompts/webgl/melted-bronze-cool-down/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/melted-bronze-cool-down/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 32s | 93s | 2 | [open](prompts/webgl/melted-bronze-cool-down/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/melted-bronze-cool-down/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 188s | 2 | [open](prompts/webgl/melted-bronze-cool-down/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Tensor Fold

A flat square of washi paper folds into impossible 3D geometry via a single vertical drag — vertex shader interpolates crease dihedral angles, deepening shadows in the valleys. Raking light, matte fiber grain, no…

**Status:** polished · `raw-webgl` `vertex-shader` `crease-simulation` `single-file-html` `glsl` `paper-material` `fold-morph` `washi-grain` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/webgl/origami-tensor-fold/prompt.md) · [extended](prompts/webgl/origami-tensor-fold/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/origami-tensor-fold/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 93s | 2 | [open](prompts/webgl/origami-tensor-fold/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Silver Tarnish

Interactive WebGL silver tarnish scrubber using Three.js PBR shaders and dynamic DataTexture masking for realistic polishing.

**Status:** polished · `shader-mask` `pbr` `silver` `oxidation` `cleaning` `three-js` `metal-workflow` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/oxidized-silver-tarnish-scrub/prompt.md) · [extended](prompts/webgl/oxidized-silver-tarnish-scrub/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/oxidized-silver-tarnish-scrub/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 20s | 304s | 2 | [open](prompts/webgl/oxidized-silver-tarnish-scrub/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/oxidized-silver-tarnish-scrub/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.1s | 134s | 2 | [open](prompts/webgl/oxidized-silver-tarnish-scrub/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Phononic Crystal Deflection

Raw WebGL simulation of acoustic wave deflection through a phononic crystal lattice. A custom fragment shader renders pressure fields as dynamic color gradients, while a frequency slider manipulates Bragg scattering…

**Status:** polished · `raw-webgl` `fragment-shader` `wave-propagation` `metamaterials` `acoustics` `scientific-viz` `webgl` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/phononic-crystal-sound-wave-deflection/prompt.md) · [extended](prompts/webgl/phononic-crystal-sound-wave-deflection/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/phononic-crystal-sound-wave-deflection/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 6.4s | 204s | 7 | [open](prompts/webgl/phononic-crystal-sound-wave-deflection/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/phononic-crystal-sound-wave-deflection/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 98s | 7 | [open](prompts/webgl/phononic-crystal-sound-wave-deflection/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Brush & Nap

Interactive 3D velvet cushion where mouse drag physically deforms the mesh and rotates tangent vectors, revealing embossed typography through shifting anisotropic sheen.

**Status:** polished · `webgl` `three-js` `soft-body-physics` `anisotropic-material` `velvet` `tactile` `deformation` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/satin-velvet-brush-deform/prompt.md) · [extended](prompts/webgl/satin-velvet-brush-deform/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/satin-velvet-brush-deform/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.6s | 232s | 1 | [open](prompts/webgl/satin-velvet-brush-deform/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/satin-velvet-brush-deform/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 146s | 1 | [open](prompts/webgl/satin-velvet-brush-deform/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Sodium Vapor CRT

A PBR glass envelope containing ionized sodium vapor. Users scrub a 'warm-up' timeline to accelerate gas phase-change, transitioning light from dull red to bright sodium yellow with thermal distortion.

**Status:** polished · `three-js` `pbr` `volumetric-lighting` `glass-shader` `thermal-simulation` `retro-tech` `material-study` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/sodium-vapor-crt-glass/prompt.md) · [extended](prompts/webgl/sodium-vapor-crt-glass/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/sodium-vapor-crt-glass/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 2.7s | 369s | 1 | [open](prompts/webgl/sodium-vapor-crt-glass/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/sodium-vapor-crt-glass/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 170s | 1 | [open](prompts/webgl/sodium-vapor-crt-glass/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Inversion Layer

Raw WebGL raymarcher: camera descends through an opaque smog deck via mouse-Y altitude mapping, volumetric density bands dissolve to reveal brutalist block geometry below. Perlin-displaced inversion boundary rendered…

**Status:** polished · `raw-webgl` `raymarching` `volumetric-fog` `heightmap` `inversion-shader` `camera-dive` `single-file-html` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/webgl/thermal-inversion-smog-city/prompt.md) · [extended](prompts/webgl/thermal-inversion-smog-city/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/thermal-inversion-smog-city/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 104s | 2 | [open](prompts/webgl/thermal-inversion-smog-city/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Thermokarst Collapse

Interactive permafrost simulation where a temperature slider drives terrain subsidence, revealing ice lenses and methane pockets through honest material shifts.

**Status:** polished · `three-js` `procedural-terrain` `displacement-map` `climate-viz` `camera-orbit` `webgl` `material-transition` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/tundra-permafrost-thaw/prompt.md) · [extended](prompts/webgl/tundra-permafrost-thaw/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/tundra-permafrost-thaw/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.4s | 163s | 2 | [open](prompts/webgl/tundra-permafrost-thaw/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/tundra-permafrost-thaw/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 171s | 2 | [open](prompts/webgl/tundra-permafrost-thaw/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Obsidian Shear & Chill

Raymarched SDF volcanic glass shard where a tensile stress slider drives Voronoi crack propagation and internal thermal glow, revealing molten core.

**Status:** polished · `raw-webgl` `raymarching` `sdf` `glsl` `fracture-simulation` `thermal-radiation` `volcanic-glass` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/volcanic-glass-cooling-shear/prompt.md) · [extended](prompts/webgl/volcanic-glass-cooling-shear/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/volcanic-glass-cooling-shear/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 1.9s | 121s | 1 | [open](prompts/webgl/volcanic-glass-cooling-shear/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/volcanic-glass-cooling-shear/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.2s | 167s | 2 | [open](prompts/webgl/volcanic-glass-cooling-shear/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hydraulic Voxel Erosion

Real-time hydraulic erosion on a 128x128 voxel grid. Click to spawn rain; compute shaders simulate water flow and sediment transport, carving deep channels into procedural terrain with visible wetness maps.

**Status:** polished · `webgl` `compute-shader` `erosion` `procedural` `voxel` `terrain` `deliverable-single-file-html-css-js` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/webgl/voxel-erosion-hydraulic-map/prompt.md) · [extended](prompts/webgl/voxel-erosion-hydraulic-map/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/webgl/voxel-erosion-hydraulic-map/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 2.9s | 385s | 2 | [open](prompts/webgl/voxel-erosion-hydraulic-map/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/webgl/voxel-erosion-hydraulic-map/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.0s | 171s | 2 | [open](prompts/webgl/voxel-erosion-hydraulic-map/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Editorial

### Bluebook Ink Transfer

A cyanotype architectural folio where scroll velocity controls ink transfer physics. Fast scroll smudges text; slow scroll causes bleed. Find the perfect transfer zone for crisp legibility.

**Status:** polished · `bluebook` `cyanotype` `architecture` `ink-transfer` `scroll-velocity` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/bluebook-ink-transfer/prompt.md) · [extended](prompts/editorial/bluebook-ink-transfer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/bluebook-ink-transfer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 20s | 276s | 6 | [open](prompts/editorial/bluebook-ink-transfer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/bluebook-ink-transfer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 385s | 2 | [open](prompts/editorial/bluebook-ink-transfer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Molting Cycle

Carapace Press: A nocturnal entomological journal where scroll velocity physically shatters the dark chitinous top layer to reveal the pale, bioluminescent substrate beneath.

**Status:** polished · `entomology` `molting` `layers` `organic` `reveal` `night` `bioluminescence` `editorial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/chitin-molting-exoskeleton/prompt.md) · [extended](prompts/editorial/chitin-molting-exoskeleton/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/chitin-molting-exoskeleton/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 7.9s | 742s | 4 | [open](prompts/editorial/chitin-molting-exoskeleton/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/chitin-molting-exoskeleton/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 232s | 2 | [open](prompts/editorial/chitin-molting-exoskeleton/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Rated Capacity

An editorial interface for 'Lift & Limit' where scroll depth simulates physical load, causing the text column to sag and strain against a crane-hook metaphor, complete with dynamic SWL indicators and industrial…

**Status:** polished · `crane` `tension` `safety` `structural` `physics` `warning` `industrial` `grid` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/crane-hook-load-chart/prompt.md) · [extended](prompts/editorial/crane-hook-load-chart/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/crane-hook-load-chart/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 10s | 582s | 9 | [open](prompts/editorial/crane-hook-load-chart/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/crane-hook-load-chart/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 207s | 8 | [open](prompts/editorial/crane-hook-load-chart/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mass Balance Ledger

A vertical scroll narrative where annual glacier mass balance data manifests as physical sediment layers. Positive growth builds blue strata; negative melt carves red erosion into the bedrock, revealing sub-glacial…

**Status:** polished · `glaciology` `sediment` `layered` `carve` `climate` `vertical-scroll` `canvas2d` `data-story` `editorial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/glacier-mass-balance-deposit/prompt.md) · [extended](prompts/editorial/glacier-mass-balance-deposit/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/glacier-mass-balance-deposit/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 8.2s | 336s | 6 | [open](prompts/editorial/glacier-mass-balance-deposit/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/glacier-mass-balance-deposit/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.8s | 218s | 1 | [open](prompts/editorial/glacier-mass-balance-deposit/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Foundry & Flaw

Editorial design for Matrix Quarterly simulating lead type casting. Features Bodoni Moda headlines, IBM Plex Mono body, and a 12-column grid with beveled 'furniture' lines. Includes drop animations, re-casting…

**Status:** polished · `typography` `casting` `lead` `weight` `grid` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/hammered-lead-type/prompt.md) · [extended](prompts/editorial/hammered-lead-type/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/hammered-lead-type/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.5s | 325s | 3 | [open](prompts/editorial/hammered-lead-type/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/hammered-lead-type/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.4s | 185s | 3 | [open](prompts/editorial/hammered-lead-type/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Edge

A culinary manual where scroll velocity acts as friction. Text columns split by a central steel spine, snapping into perfect alignment only when scrolled slowly, simulating the honing of a keen edge.

**Status:** polished · `precision` `steel` `geometry` `sharpness` `editorial` `interactive` `monochrome` `kinetic-type` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/knife-edge-registration/prompt.md) · [extended](prompts/editorial/knife-edge-registration/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/knife-edge-registration/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 6.9s | 322s | 2 | [open](prompts/editorial/knife-edge-registration/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/knife-edge-registration/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 141s | 7 | [open](prompts/editorial/knife-edge-registration/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Steel Index

Horizontal scroll reveals knives on dark linen; each blade rotates upright as you pass it, with metallurgy data etched alongside the spine reflection.

**Status:** polished · `culinary-craft` `japanese-knife` `horizontal-scroll` `steel-metallurgy` `monograph` `object-as-hero` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/editorial/knife-roll-blade-index-spread/prompt.md) · [extended](prompts/editorial/knife-roll-blade-index-spread/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/knife-roll-blade-index-spread/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 3.8s | 135s | 7 | [open](prompts/editorial/knife-roll-blade-index-spread/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Ledger Rule Justification

A vertical spine balances text columns like debit/credit entries. Scroll depth stretches the spine; blocks snap to horizontal rules with magnetic tension.

**Status:** polished · `ledger` `accounting` `balance` `tether` `structure` `editorial` `spine` `double-entry` `typography` `scroll-driven` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/ledger-rule-justification/prompt.md) · [extended](prompts/editorial/ledger-rule-justification/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/ledger-rule-justification/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 21s | 174s | 8 | [open](prompts/editorial/ledger-rule-justification/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/ledger-rule-justification/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 211s | 5 | [open](prompts/editorial/ledger-rule-justification/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Chef's Fold

A recipe journal where the layout behaves like a folded linen napkin. Scrolling unfolds the cloth to reveal nested chapters, with crisp creases acting as visual dividers and tactile interaction.

**Status:** polished · `editorial` `textile` `craft` `geometry` `culinary` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/linen-fold-accordion/prompt.md) · [extended](prompts/editorial/linen-fold-accordion/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/linen-fold-accordion/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.9s | 448s | 2 | [open](prompts/editorial/linen-fold-accordion/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/linen-fold-accordion/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 212s | 1 | [open](prompts/editorial/linen-fold-accordion/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Seam & Vein

Editorial spread where article hierarchy maps to marble strata bands; sticky horizontal provenance rail tracks quarry origin, cut-plane reveals embed footnotes in deeper geological layers.

**Status:** polished · `marble` `quarry` `geology` `cross-section` `provenance-rail` `architectural-criticism` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/editorial/marble-quarry-block-section-cut/prompt.md) · [extended](prompts/editorial/marble-quarry-block-section-cut/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/marble-quarry-block-section-cut/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 3.0s | 183s | 6 | [open](prompts/editorial/marble-quarry-block-section-cut/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Microfilm Reel Focus

Scroll-driven microfilm reader where text blurs at edges and snaps sharp in a central optical gate, simulating 16mm reel mechanics with grain and jitter.

**Status:** polished · `microfilm` `optical` `focus` `archives` `scanline` `analog` `depth-of-field` `editorial` `interactive` `precision` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/microfilm-reel-focus-scan/prompt.md) · [extended](prompts/editorial/microfilm-reel-focus-scan/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/microfilm-reel-focus-scan/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 31s | 148s | 6 | [open](prompts/editorial/microfilm-reel-focus-scan/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/microfilm-reel-focus-scan/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 150s | 5 | [open](prompts/editorial/microfilm-reel-focus-scan/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Containment Protocol

A safety report where scrolling compresses a copper canister seal; radiation particles drift and text density shifts as integrity drops.

**Status:** polished · `nuclear` `containment` `seal` `warning` `industrial` `long-form` `tension` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/nuclear-waste-canister-seal/prompt.md) · [extended](prompts/editorial/nuclear-waste-canister-seal/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/nuclear-waste-canister-seal/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.9s | 221s | 8 | [open](prompts/editorial/nuclear-waste-canister-seal/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/nuclear-waste-canister-seal/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.8s | 239s | 2 | [open](prompts/editorial/nuclear-waste-canister-seal/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Decay Ribbon

A vertical editorial scroll where a single SVG ribbon unspools downward, its altitude and waviness mapped to satellite telemetry, culminating in a dramatic atmospheric burn-off.

**Status:** polished · `orbital` `ribbon` `svg-path` `telemetry` `burn-off` `vertical-narrative` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/orbital-decay-ribbon/prompt.md) · [extended](prompts/editorial/orbital-decay-ribbon/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/orbital-decay-ribbon/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 5.3s | 280s | 8 | [open](prompts/editorial/orbital-decay-ribbon/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/orbital-decay-ribbon/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 180s | 1 | [open](prompts/editorial/orbital-decay-ribbon/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Iron Oxide Archive

A digital folio where black stamped text oxidizes into rust flakes as you scroll, revealing archival layers beneath. Hovering polishes text back to reveal hidden history.

**Status:** polished · `oxidation` `decay` `history` `reveal` `iron` `editorial` `tactile` `scroll-driven` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/oxidized-iron-marginalia/prompt.md) · [extended](prompts/editorial/oxidized-iron-marginalia/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/oxidized-iron-marginalia/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.1s | 271s | 1 | [open](prompts/editorial/oxidized-iron-marginalia/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/oxidized-iron-marginalia/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 232s | 1 | [open](prompts/editorial/oxidized-iron-marginalia/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Phosphorescent Bloom

A dark-mode essay where paragraph luminance correlates with read-time, creating a biological attention heat-map for 'Mycelium Quarterly'.

**Status:** polished · `fungi` `glow` `read-time` `attention` `dark` `organic` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/phosphorescent-fungal-bloom/prompt.md) · [extended](prompts/editorial/phosphorescent-fungal-bloom/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/phosphorescent-fungal-bloom/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 6.0s | 267s | 8 | [open](prompts/editorial/phosphorescent-fungal-bloom/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/phosphorescent-fungal-bloom/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 151s | 6 | [open](prompts/editorial/phosphorescent-fungal-bloom/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Glaze Section

Scroll through horizontal strata of a porcelain cross-section — slip-cast body, engobe, glaze layers — each band revealing ceramic criticism with craze-line propagation and compressible section boundaries.

**Status:** polished · `ceramics` `cross-section` `stratigraphy` `glaze` `material-study` `long-form` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/editorial/porcelain-glaze-cross-section-folio/prompt.md) · [extended](prompts/editorial/porcelain-glaze-cross-section-folio/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/porcelain-glaze-cross-section-folio/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.9s | 301s | 5 | [open](prompts/editorial/porcelain-glaze-cross-section-folio/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Barometric Essay: Atmosphere Quarterly

A long-form climate essay where narrative intensity drives an analog pressure gauge. Text density and contrast tighten as the needle sweeps toward the red zone, simulating an approaching storm front.

**Status:** polished · `gauge` `weather` `pressure` `analog` `tension` `climate` `industrial` `reading-rhythm` `editorial` `infrastructure` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/pressure-vessel-gauge-sweep/prompt.md) · [extended](prompts/editorial/pressure-vessel-gauge-sweep/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/pressure-vessel-gauge-sweep/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.5s | 527s | 8 | [open](prompts/editorial/pressure-vessel-gauge-sweep/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/pressure-vessel-gauge-sweep/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 219s | 7 | [open](prompts/editorial/pressure-vessel-gauge-sweep/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cure

High-fidelity editorial landing page for 'Saline Press' featuring industrial precision, monochrome palette, and crystallization-based text animations.

**Status:** polished · `organic` `geometry` `growth` `texture` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/salt-crystallization-growth/prompt.md) · [extended](prompts/editorial/salt-crystallization-growth/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/salt-crystallization-growth/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.1s | 469s | 3 | [open](prompts/editorial/salt-crystallization-growth/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/salt-crystallization-growth/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.1s | 225s | 5 | [open](prompts/editorial/salt-crystallization-growth/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### The Vacuum Seal Protocol

High-fidelity editorial experience for 'Chef & Vacuum' molecular gastronomy. Sterile lab aesthetic with vacuum seal scroll physics, strict tri-color palette, and monospace typography. Single-file HTML/CSS/JS.

**Status:** polished · `molecular` `vacuum` `tension` `editorial` `physics` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/sous-vide-bubble-alignment/prompt.md) · [extended](prompts/editorial/sous-vide-bubble-alignment/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/sous-vide-bubble-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.5s | 490s | 9 | [open](prompts/editorial/sous-vide-bubble-alignment/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/sous-vide-bubble-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 200s | 7 | [open](prompts/editorial/sous-vide-bubble-alignment/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Hot Plate

A high-end editorial web experience titled 'Hot Plate' for the fictional fine-dining publication 'Service'. The interface simulates a kitchen pass, using a steam mechanic that dissipates to reveal a meticulously…

**Status:** polished · `steam` `reveal` `menu` `atmosphere` `editorial` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/steam-condensation-read/prompt.md) · [extended](prompts/editorial/steam-condensation-read/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/steam-condensation-read/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.5s | 380s | 6 | [open](prompts/editorial/steam-condensation-read/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/steam-condensation-read/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 216s | 5 | [open](prompts/editorial/steam-condensation-read/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Condensation Index

A beverage pairing annual where a foggy glass surface obscures content. Cursor movement wipes away condensation to reveal pairings, simulating looking through chilled steel and glass.

**Status:** polished · `editorial` `interactive` `texture` `beverage` `atmospheric` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/steam-visibility-layer/prompt.md) · [extended](prompts/editorial/steam-visibility-layer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/steam-visibility-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 12s | 317s | 8 | [open](prompts/editorial/steam-visibility-layer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/steam-visibility-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 245s | 5 | [open](prompts/editorial/steam-visibility-layer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Extruded Narrative

A long-form essay on pasta engineering where text strands stretch, thin, and vibrate like dough through a brass die, toggling between spaghetti and rigatoni layouts.

**Status:** polished · `material` `physics` `typography` `craft` `verticality` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/steel-pasta-extrusion/prompt.md) · [extended](prompts/editorial/steel-pasta-extrusion/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/steel-pasta-extrusion/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 6.6s | 305s | 7 | [open](prompts/editorial/steel-pasta-extrusion/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/steel-pasta-extrusion/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.1s | 208s | 3 | [open](prompts/editorial/steel-pasta-extrusion/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Vellum Dust Settling

An immersive editorial experience simulating manuscript conservation where scroll velocity acts as wind, blowing away dust particles to reveal text. Fast scrolling clears the view; slow scrolling lets dust settle and…

**Status:** polished · `manuscript` `conservation` `dust` `particle-system` `breath` `archival` `vellum` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/editorial/vellum-dust-settling/prompt.md) · [extended](prompts/editorial/vellum-dust-settling/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/editorial/vellum-dust-settling/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.8s | 158s | 4 | [open](prompts/editorial/vellum-dust-settling/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/vellum-dust-settling/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 226s | 3 | [open](prompts/editorial/vellum-dust-settling/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Fiber Register

Literary magazine where stacked translucent washi layers govern reading depth — mouse parallax separates sheets, fiber strands drift across text, and chapter transitions peel one semi-transparent layer away to reveal…

**Status:** polished · `washi` `paper-making` `translucency` `layering` `japanese-stationery` `literary` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/editorial/washi-paper-fiber-translucency-layering/prompt.md) · [extended](prompts/editorial/washi-paper-fiber-translucency-layering/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/editorial/washi-paper-fiber-translucency-layering/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.4s | 149s | 4 | [open](prompts/editorial/washi-paper-fiber-translucency-layering/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

## Interfaces

### Studio Soundproofing Planner

Direct manipulation of acoustic physics: drag foam panels onto a room diagram to visualize real-time sound wave reflection dampening and dead-zone creation.

**Status:** polished · `audio` `acoustics` `diagram` `drag-drop` `simulation` `canvas2d` `engineering` `interactive` `precision` `tool-surface` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/acoustic-panel-attenuation/prompt.md) · [extended](prompts/interfaces/acoustic-panel-attenuation/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/acoustic-panel-attenuation/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 15s | 531s | 8 | [open](prompts/interfaces/acoustic-panel-attenuation/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/acoustic-panel-attenuation/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 167s | 6 | [open](prompts/interfaces/acoustic-panel-attenuation/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Analog Filter Bank Equalizer

High-precision analog equalizer UI with 5 draggable dials, real-time Canvas2D curve rendering, and industrial studio aesthetics.

**Status:** polished · `audio` `equalizer` `canvas2d` `instrument-panel` `utility` `precision` `engineering` `frequency` `tool-surface` `minimal` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/analog-filter-bank-equalizer/prompt.md) · [extended](prompts/interfaces/analog-filter-bank-equalizer/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/analog-filter-bank-equalizer/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 5.8s | 238s | 9 | [open](prompts/interfaces/analog-filter-bank-equalizer/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/analog-filter-bank-equalizer/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 124s | 6 | [open](prompts/interfaces/analog-filter-bank-equalizer/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Brine Crystal Halite Growth

A dark industrial tank where salinity sliders dictate crystal lattice growth. High salinity breeds chaotic, rapid fracturing; low salinity yields slow, perfect geometric cubes. Achieve target purity.

**Status:** polished · `chemistry` `growth-sim` `canvas` `salinity` `geometric` `industrial` `tool-surface` `physics` `precision` `interactive` `minimal` `infrastructure` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/brine-crystal-halite-growth/prompt.md) · [extended](prompts/interfaces/brine-crystal-halite-growth/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/brine-crystal-halite-growth/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 7.8s | 190s | 1 | [open](prompts/interfaces/brine-crystal-halite-growth/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/brine-crystal-halite-growth/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.7s | 175s | 6 | [open](prompts/interfaces/brine-crystal-halite-growth/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Collation Station

Drag page thumbnails from a left rail into ordered columns; a live quire diagram tracks expected vs. actual folio counts, flagging skips and duplicates with red pencil strikes on warm grey stock.

**Status:** polished · `bookbinding` `archival` `print-production` `drag-drop` `validation` `utility` `paper-texture` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/interfaces/collation-station-proof-reader/prompt.md) · [extended](prompts/interfaces/collation-station-proof-reader/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/collation-station-proof-reader/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 183s | 5 | [open](prompts/interfaces/collation-station-proof-reader/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Crimson Dye Bath Revision

A textile revision tool interface for 'Cinnabar & Co.' featuring a vertical split layout comparing raw fabric against a dyed result. A custom slider controls immersion time, applying a crimson dye overlay via CSS…

**Status:** polished · `textile` `color-theory` `split-pane` `slider-interaction` `state-management` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/crimson-dye-bath-revision/prompt.md) · [extended](prompts/interfaces/crimson-dye-bath-revision/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/crimson-dye-bath-revision/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.7s | 128s | 2 | [open](prompts/interfaces/crimson-dye-bath-revision/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/crimson-dye-bath-revision/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 130s | 2 | [open](prompts/interfaces/crimson-dye-bath-revision/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Cell Split

High-fidelity industrial instrument panel for electrolysis simulation. Features canvas-based particle physics, strict brutalist UI, and real-time load balancing feedback.

**Status:** polished · `chemistry` `flow` `balance` `industrial` `svg` `utility` `simulation` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/electrolysis-cell-balance/prompt.md) · [extended](prompts/interfaces/electrolysis-cell-balance/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/electrolysis-cell-balance/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 5.9s | 173s | 3 | [open](prompts/interfaces/electrolysis-cell-balance/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/electrolysis-cell-balance/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.1s | 128s | 7 | [open](prompts/interfaces/electrolysis-cell-balance/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Verdigris OS: Oxidative Data Excavation

Copper-oxidation simulation where timeline scrubbing acts as a polishing agent, clearing green bloom to reveal crisp white data lines beneath.

**Status:** polished · `environmental` `oxidation` `canvas` `reactive` `dashboard` `verdigris` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/ferrous-oxide-bloom-filter/prompt.md) · [extended](prompts/interfaces/ferrous-oxide-bloom-filter/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/ferrous-oxide-bloom-filter/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.9s | 429s | 8 | [open](prompts/interfaces/ferrous-oxide-bloom-filter/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/ferrous-oxide-bloom-filter/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 232s | 3 | [open](prompts/interfaces/ferrous-oxide-bloom-filter/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Forensic Glass Fracture Comparator

Split-pane forensic viewer: annotate fracture patterns on the right pane, see mirrored region highlights on the left, then stamp an approve or deny decision.

**Status:** polished · `insurance` `claims` `split-pane` `annotation` `decision-tool` `forensic` `svelte` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/interfaces/forensic-glass-fracture-compare/prompt.md) · [extended](prompts/interfaces/forensic-glass-fracture-compare/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/forensic-glass-fracture-compare/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.1s | 142s | 3 | [open](prompts/interfaces/forensic-glass-fracture-compare/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Furoshiki Wrapping

A gift registry interface where privacy is determined by knot complexity. Users drag virtual fabric corners to tie knots; simple knots are public, double knots encrypt the message. Physics-based cloth simulation…

**Status:** polished · `gift` `textile` `encryption` `japan` `physics` `tactile` `privacy` `single-file-html` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/furoshiki-wrapping-protocol/prompt.md) · [extended](prompts/interfaces/furoshiki-wrapping-protocol/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/furoshiki-wrapping-protocol/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.7s | 712s | 6 | [open](prompts/interfaces/furoshiki-wrapping-protocol/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/furoshiki-wrapping-protocol/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 224s | 3 | [open](prompts/interfaces/furoshiki-wrapping-protocol/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Gasket Compression Logic

Build a single-file mechanical seal configurator with drag-and-drop gasket stacking, real-time compression physics, and tolerance validation.

**Status:** polished · `mechanical` `assembly` `drag-drop` `validation` `industrial` `tolerance` `utility` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/gasket-compression-logic/prompt.md) · [extended](prompts/interfaces/gasket-compression-logic/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/gasket-compression-logic/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 5.7s | 245s | 8 | [open](prompts/interfaces/gasket-compression-logic/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/gasket-compression-logic/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.9s | 190s | 6 | [open](prompts/interfaces/gasket-compression-logic/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### HazMat Cargo Manifest Verifier

Industrial HazMat manifest verifier with dynamic hazard stripes, stamp verification, and brutalist utility design.

**Status:** polished · `logistics` `hazmat` `stamping` `utility` `form-validation` `high-contrast` `warning` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/hazmat-cargo-manifest-verify/prompt.md) · [extended](prompts/interfaces/hazmat-cargo-manifest-verify/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/hazmat-cargo-manifest-verify/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 12s | 297s | 7 | [open](prompts/interfaces/hazmat-cargo-manifest-verify/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/hazmat-cargo-manifest-verify/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 164s | 5 | [open](prompts/interfaces/hazmat-cargo-manifest-verify/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Bleed Logic

Interactive SVG schematic of a hydraulic brake line where users drag a bleed valve to displace air bubbles. Bubbles drift via physics simulation and pop into a catch cup upon reaching the outlet. Minimalist…

**Status:** polished · `schematic` `diagram` `displacement` `automotive` `drag-drop` `utility` `svg` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/hydraulic-brake-fluid-bleed/prompt.md) · [extended](prompts/interfaces/hydraulic-brake-fluid-bleed/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/hydraulic-brake-fluid-bleed/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 2.5s | 189s | 9 | [open](prompts/interfaces/hydraulic-brake-fluid-bleed/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/hydraulic-brake-fluid-bleed/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.3s | 155s | 7 | [open](prompts/interfaces/hydraulic-brake-fluid-bleed/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Kintsugi Joinery Scheduler

A drag-and-drop scheduler where filling timeline gaps requires 2px precision to 'set' a gold joinery line, turning logistics into a restorative craft.

**Status:** polished · `japan` `repair` `calendar` `tolerance` `craft` `interactive` `precision` `tactile` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/kintsugi-joinery-scheduler/prompt.md) · [extended](prompts/interfaces/kintsugi-joinery-scheduler/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/kintsugi-joinery-scheduler/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 5.0s | 465s | 8 | [open](prompts/interfaces/kintsugi-joinery-scheduler/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/kintsugi-joinery-scheduler/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.4s | 247s | 5 | [open](prompts/interfaces/kintsugi-joinery-scheduler/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Letterpress Compositor

Working imposition tool where glyphs compress under a pressure slider—descenders flatten, counters narrow—and ink-depth gradients shift from translucent to saturated, making letterform deformation the primary…

**Status:** polished · `print-production` `kinetic-type` `counter-pressure` `imposition` `utility` `svelte` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/interfaces/letterpress-compositor-kinetic/prompt.md) · [extended](prompts/interfaces/letterpress-compositor-kinetic/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/letterpress-compositor-kinetic/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.3s | 118s | 6 | [open](prompts/interfaces/letterpress-compositor-kinetic/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Linen Ferment Tracker

Artisan cheese rind logger with procedural noise texture evolving from sparse white to dense grey based on humidity/salt data. Single-file HTML/CSS/JS.

**Status:** polished · `timeline` `procedural-noise` `logging` `organic` `aging` `data-entry` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/linen-fermentation-log/prompt.md) · [extended](prompts/interfaces/linen-fermentation-log/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/linen-fermentation-log/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.0s | 255s | 2 | [open](prompts/interfaces/linen-fermentation-log/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/linen-fermentation-log/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.6s | 178s | 1 | [open](prompts/interfaces/linen-fermentation-log/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Print Shop Ink Calculator

Build 'Plate & Press', a utilitarian print estimation tool with a 60/40 split layout. Features CMYK sliders, real-time canvas simulation with ink bleed physics, and industrial styling.

**Status:** polished · `print` `estimation` `canvas` `ink` `tool` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/lithography-ink-coverage/prompt.md) · [extended](prompts/interfaces/lithography-ink-coverage/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/lithography-ink-coverage/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 7.2s | 314s | 8 | [open](prompts/interfaces/lithography-ink-coverage/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/lithography-ink-coverage/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.8s | 159s | 2 | [open](prompts/interfaces/lithography-ink-coverage/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Mon no B Groceries

A conceptual grocery interface using physical ledger metaphors: items hang as paper tags on a central wire. Cutting tags triggers snappy animations, while cart weight influences the wire's ambient sway.

**Status:** polished · `grocery` `ledger` `physicality` `japan` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/mon-nob-grocery-ledger/prompt.md) · [extended](prompts/interfaces/mon-nob-grocery-ledger/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/mon-nob-grocery-ledger/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 499ms | 169s | 1 | [open](prompts/interfaces/mon-nob-grocery-ledger/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 289ms | 127s | — | — |

---

### Air Pressure Task Queue

A physical task queue where priority is pressure. Drag bubbles to inflate; high-pressure tasks pulse, vibrate, and push adjacent tasks away, enforcing spatial hierarchy.

**Status:** polished · `canvas` `physics` `task-management` `industrial-ui` `interactive` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/pneumatic-actuator-queue/prompt.md) · [extended](prompts/interfaces/pneumatic-actuator-queue/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/pneumatic-actuator-queue/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 7.2s | 264s | 8 | [open](prompts/interfaces/pneumatic-actuator-queue/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/pneumatic-actuator-queue/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.0s | 204s | 6 | [open](prompts/interfaces/pneumatic-actuator-queue/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Seismograph Ink Trace

A physical seismograph UI for server health. A rotating drum renders latency as permanent ink traces. Users drag the pen arm to annotate incidents, creating irreversible ink blots.

**Status:** polished · `monitoring` `seismograph` `ink` `hardware` `latency` `permanent` `canvas2d` `physics` `tactile` `infrastructure` `minimal` `precision` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/seismograph-ink-trace/prompt.md) · [extended](prompts/interfaces/seismograph-ink-trace/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/seismograph-ink-trace/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.3s | 257s | 8 | [open](prompts/interfaces/seismograph-ink-trace/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/seismograph-ink-trace/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.5s | 174s | 7 | [open](prompts/interfaces/seismograph-ink-trace/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Shoji Screen Privacy

A team collaboration interface where presence is communicated through the opacity of shoji paper panels and the movement of shadows behind them, replacing status dots with architectural light.

**Status:** polished · `collaboration` `light` `japan` `architecture` `kumiko` `presence` `html` `css` `js` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/shoji-screen-privacy/prompt.md) · [extended](prompts/interfaces/shoji-screen-privacy/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/shoji-screen-privacy/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 3.9s | 342s | 2 | [open](prompts/interfaces/shoji-screen-privacy/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/shoji-screen-privacy/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.3s | 180s | 6 | [open](prompts/interfaces/shoji-screen-privacy/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Thermal Equilibrium Simulator

CoreTemp: A single-file HTML/CSS/JS dashboard simulating 1D heat diffusion for sous-vide cooking. Features real-time Canvas visualization, elastic UI feedback on pasteurization threshold crossing, and precise thermal…

**Status:** polished · `thermodynamics` `simulation` `canvas` `culinary` `precision` `graph` `physics` `minimal` `tool` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/sous-vide-thermal-equilibrium/prompt.md) · [extended](prompts/interfaces/sous-vide-thermal-equilibrium/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/sous-vide-thermal-equilibrium/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 126k | — | — | 7.6s | 224s | 6 | [open](prompts/interfaces/sous-vide-thermal-equilibrium/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/sous-vide-thermal-equilibrium/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 1.8s | 208s | 5 | [open](prompts/interfaces/sous-vide-thermal-equilibrium/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Substation Relay Lockout Protocol

IsolatorOS: A high-voltage grid maintenance interface enforcing deliberate action via hold-to-arm/release-to-trip mechanics. Strict industrial aesthetic with hazard colors, DIN/IBM Plex fonts, and physical simulation.

**Status:** polished · `safety` `utility` `hazard-stripes` `stencil` `industrial` `state-machine` `toggle-interaction` `high-contrast` `infrastructure` `warning` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/substation-relay-lockout/prompt.md) · [extended](prompts/interfaces/substation-relay-lockout/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/substation-relay-lockout/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 3.9s | 202s | 9 | [open](prompts/interfaces/substation-relay-lockout/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/substation-relay-lockout/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.2s | 238s | 1 | [open](prompts/interfaces/substation-relay-lockout/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Timing Conductor

Draggable subtitle blocks stretch over a waveform band — letters elongate like taffy under tension, snap to audio peaks with rubber-band feedback, and spring back on release.

**Status:** polished · `post-production` `kinetic-type` `timing` `audio-sync` `utility` `single-file-html` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/interfaces/subtitle-timing-waveform-conductor/prompt.md) · [extended](prompts/interfaces/subtitle-timing-waveform-conductor/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/subtitle-timing-waveform-conductor/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.5s | 150s | 7 | [open](prompts/interfaces/subtitle-timing-waveform-conductor/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Vacuum Plunge Timer

A cryo-blast timer interface where a circular gauge visually compresses as air is evacuated, using sterile blue/cyan aesthetics and industrial typography.

**Status:** polished · `canvas2d` `depth-simulation` `compression` `industrial` `cold` `timer` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/vacuum-chamber-plunge/prompt.md) · [extended](prompts/interfaces/vacuum-chamber-plunge/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/vacuum-chamber-plunge/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | 262k | — | — | 11s | 121s | 1 | [open](prompts/interfaces/vacuum-chamber-plunge/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) |
| ![Qwen4-35B-A3B-UD-Q4_K_XL](prompts/interfaces/vacuum-chamber-plunge/runs/qwen4-35b-a3b-ud-q4-k-xl/preview.png) | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 2.6s | 177s | 1 | [open](prompts/interfaces/vacuum-chamber-plunge/runs/qwen4-35b-a3b-ud-q4-k-xl/demo/index.html) · default |

---

### Tier Press

Pricing configurator where feature labels literally thicken in weight as you upgrade — variable font interpolation is the sole tier differentiator, no cards or columns.

**Status:** polished · `pricing-configurator` `variable-font` `react` `typography-performer` `single-column` · brief by `Qwen4-35B-A3B-UD-Q4_K_XL`

[prompt](prompts/interfaces/variable-weight-price-table/prompt.md) · [extended](prompts/interfaces/variable-weight-price-table/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 133ms | 60s | — | — |

---

### Mono no Aware: Erosive Weather Station

A meteorological interface where data degrades the UI. Rain erodes wood-grain textures, sun bleaches ink, and humidity causes paper to curl and stain. The visual state is a direct physical consequence of the weather…

**Status:** polished · `weather` `texture` `japan` `decay` `wabi-sabi` `data-visualization` `organic-ui` `materiality` · brief by `Qwen3.8-Flash-Next-UD-Q4_K_XL`

[prompt](prompts/interfaces/wabi-sabi-weather-station/prompt.md) · [extended](prompts/interfaces/wabi-sabi-weather-station/prompt.full.md)

#### Model runs

| Preview | Model | Engine | Think | Ctx | In | Out | TTFT | Gen | Score | Demo |
|:-------:|-------|--------|:-----:|----:|---:|----:|-----:|----:|------:|------|
| ![Qwen3.8-Flash-Next-UD-Q4_K_XL](prompts/interfaces/wabi-sabi-weather-station/runs/qwen3-8-flash-next-ud-q4-k-xl/preview.png) | `Qwen3.8-Flash-Next-UD-Q4_K_XL` | [gufo@fee9d2a](https://github.com/gufo-org/gufo/commit/fee9d2a) | off | — | — | — | 4.5s | 311s | 1 | [open](prompts/interfaces/wabi-sabi-weather-station/runs/qwen3-8-flash-next-ud-q4-k-xl/demo/index.html) · default |
| — | `Qwen4-35B-A3B-UD-Q4_K_XL` | [gufo@1f7792b](https://github.com/gufo-org/gufo/commit/1f7792b) | off | 262k | — | — | 271ms | 151s | — | — |

---

## Repo layout

```
prompts/<category>/<id>/
  meta.yaml
  prompt.md / prompt.full.md
  preview: null until first shot
  runs/<model-slug>/
    meta.yaml                 # model + provider + timestamps
    demo/index.html           # implementation for THAT model
    preview.png               # screenshot for THAT model
```

## Automation

| Command | Purpose |
|---------|---------|
| `npm run ai:new` | New prompt briefs (stores `source_model`) |
| `npm run ai:build` | Build `runs/<model>/` demo (no overwrite across models) |
| `npm run shots` | Screenshot each run → README |
| `npm run review` | Vision score; below rebuild floor → drop demo + rebuild |
| `npm run pages` | Static site `site/dist` |
| `npm run pipeline` | build → shots → pages → index |
| `npm run build` | validate + regenerate README / index / catalog |

Other AIs should read `AGENTS.md` and write entries that pass `npm run build`.
