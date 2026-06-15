# ICML 2026 — "Position: If open source is to win, it must go public"

Conference poster for the ICML 2026 **Spotlight** position paper
*[If open source is to win, it must go public](https://arxiv.org/abs/2507.09296)*
(Tan, Vincent, Elkins, Sahlgren, Low, Pham, Pyysalo, Jitsev).

The poster argues that open source AI must be complemented by **public AI** —
infrastructure and institutions that keep models accessible, sustainable, and
governed in the public interest. Visual styling follows
[publicai.network](https://publicai.network) (cobalt → red/green/white scheme).

## Contents

| File | Description |
| --- | --- |
| `poster.html` | The poster **source** — a single self-contained HTML/CSS file. Edit this to iterate on the design. |
| `qr.png` | QR code (black on white) linking to the arXiv paper. Referenced by `poster.html`. |
| `ICML2026_poster_open_source_public_AI.pdf` | **Final print-ready PDF**, exactly **1210 × 910 mm** (landscape). This is the file to send to print. |
| `render.js` | Headless-Chromium script that renders `poster.html` to the print-ready PDF at the exact dimensions. |

## Print specs

- Page size: **1210 mm × 910 mm** landscape (≈ 47.64 × 35.83 in).
- Colour: red `#DC3B43` and green `#3A7F72` are graphic elements only; all text is
  black or white; gold `#E0A106` is the only text highlight.
- Fonts: Helvetica / Arial.

## How to re-render

The PDF is produced from `poster.html` with Playwright's bundled Chromium.

```bash
# one-time setup
npm install playwright
npx playwright install chromium

# regenerate the PDF (writes ICML2026_poster_open_source_public_AI.pdf)
node render.js
```

`render.js` renders at 1210 × 910 mm. (Chromium snaps millimetres to whole device
pixels, so the raw output is ~1210.06 × 910.17 mm; the committed PDF was nudged to
exact 1210 × 910 mm. For most print shops the raw render is fine.)

### Regenerating the QR code

```bash
pip install qrcode pillow
python3 -c "import qrcode; qrcode.make('https://arxiv.org/abs/2507.09296').save('qr.png')"
```

## License / attribution

Poster content is derived from the authors' paper (arXiv:2507.09296). Please retain
attribution when reusing.
