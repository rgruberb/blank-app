"""Gera js/logo-shape.js a partir de assets/logo-previa.png.

Separa as 3 faixas vermelhas do símbolo e grava o contorno de cada uma exatamente como no logo
(mesma altura e comprimento, vãos originais), com a esfera de raio 1 na origem.
Uso: python3 tools/trace-logo.py   (precisa de numpy e Pillow)
"""
import json
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
im = Image.open(ROOT / 'assets/logo-previa.png').convert('RGB').resize((800, 800), Image.BICUBIC)
a = np.asarray(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
red = (r > 140) & (g < 110) & (b < 110) & (r - g > 60)
red[470:] = False                       # ignora o texto PREVIA
CX, CY, R = 439.0, 324.5, 184.0         # esfera cinza medida no PNG (escala 800)

H, W = red.shape; lab = np.zeros((H, W), int); sizes = []; n = 0
for y in range(H):
    for x in range(W):
        if red[y, x] and not lab[y, x]:
            n += 1; q = deque([(y, x)]); lab[y, x] = n; c = 0
            while q:
                cy, cx = q.popleft(); c += 1
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    yy, xx = cy + dy, cx + dx
                    if 0 <= yy < H and 0 <= xx < W and red[yy, xx] and not lab[yy, xx]:
                        lab[yy, xx] = n; q.append((yy, xx))
            sizes.append((c, n))
top = sorted([k for _, k in sorted(sizes, reverse=True)[:3]], key=lambda k: np.where(lab == k)[0].mean())
runs = []
for k in top:
    m = lab == k
    runs.append({int(x): (int(np.where(m[:, x])[0].min()), int(np.where(m[:, x])[0].max())) for x in np.where(m.any(0))[0]})


def smooth(v, w=11):
    v = np.asarray(v, float)
    return np.convolve(np.pad(v, (w // 2, w // 2), mode='edge'), np.ones(w) / w, 'valid')


def world(pts):
    return [[round((x - CX) / R, 4), round(-(y - CY) / R, 4)] for x, y in pts]


def every4(n):
    return list(range(0, n, 4)) + ([n - 1] if (n - 1) % 4 else [])


ribbons = []
for d in runs:
    xs = sorted(d)
    t, bt, idx = smooth([d[x][0] for x in xs]), smooth([d[x][1] for x in xs]), every4(len(xs))
    ribbons.append(world([(xs[j], t[j]) for j in idx] + [(xs[j], bt[j]) for j in reversed(idx)]))

(ROOT / 'js/logo-shape.js').write_text(
    '// Contorno do símbolo PREVIA, medido em assets/logo-previa.png (gerado por tools/trace-logo.py).\n'
    '// Unidade: raio da esfera = 1, centro da esfera na origem. Faixas de cima para baixo, contorno original.\n'
    f'export const RIBBONS = {json.dumps(ribbons)};\n')
