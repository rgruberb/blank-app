"""Gera js/logo-shape.js a partir de assets/logo-previa.png.

Separa as 3 faixas vermelhas do símbolo, fecha os vãos entre elas até sobrar um sulco
(meia largura G) e grava os contornos com a esfera de raio 1 na origem.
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
G, OV = 2.3, 9.0                        # meia largura do sulco · sobra da tira do sulco por baixo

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


RIM = 0.965                             # pontas param rente à borda da esfera


def world(pts):
    out = []
    for x, y in pts:
        wx, wy = (x - CX) / R, -(y - CY) / R
        d = (wx * wx + wy * wy) ** 0.5
        if wx > 0 and d > RIM:
            wx, wy = wx * RIM / d, wy * RIM / d
        out.append([round(wx, 4), round(wy, 4)])
    return out


def every4(n):
    return list(range(0, n, 4)) + ([n - 1] if (n - 1) % 4 else [])


ribbons, grooves = [], []
for i, d in enumerate(runs):
    xs = sorted(d); t, bt = [], []
    for x in xs:
        tt, bb = d[x]
        if i > 0 and x in runs[i - 1]: tt = (runs[i - 1][x][1] + tt) / 2 + G
        if i < 2 and x in runs[i + 1]: bb = (bb + runs[i + 1][x][0]) / 2 - G
        t.append(tt); bt.append(bb)
    t, bt, idx = smooth(t), smooth(bt), every4(len(xs))
    ribbons.append(world([(xs[j], t[j]) for j in idx] + [(xs[j], bt[j]) for j in reversed(idx)]))
for i in range(2):
    xs = sorted(set(runs[i]) & set(runs[i + 1]))
    mid = smooth([(runs[i][x][1] + runs[i + 1][x][0]) / 2 for x in xs])
    idx = every4(len(xs))
    grooves.append(world([(xs[j], mid[j] - G - OV) for j in idx] + [(xs[j], mid[j] + G + OV) for j in reversed(idx)]))

(ROOT / 'js/logo-shape.js').write_text(
    '// Contorno do símbolo PREVIA, medido em assets/logo-previa.png (gerado por tools/trace-logo.py).\n'
    '// Unidade: raio da esfera = 1, centro da esfera na origem. Faixas de cima para baixo, vãos fechados até o sulco.\n'
    f'export const RIBBONS = {json.dumps(ribbons)};\nexport const GROOVES = {json.dumps(grooves)};\n')
