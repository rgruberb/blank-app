"""Leitor de anúncios de aluguel da Lopes (lopes.com.br), a partir do JSON que a página já traz."""
import html, json, re, sys, time, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
BASE = "https://www.lopes.com.br/busca/aluguel/br/rj/rio-de-janeiro/{slug}/tipo/apartamento"


def _num(txt):
    m = re.search(r"R\$\s*([\d.]+)", txt or "")
    return float(m.group(1).replace(".", "")) if m else 0.0


def _campo(txt, rotulo):
    m = re.search(rotulo + r":\s*R\$\s*([\d.]+)", txt)
    return float(m.group(1).replace(".", "")) if m else 0.0


def baixar(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "ignore")


def extrair(pagina):
    m = re.search(r'<script id="ng-state" type="application/json">(.*?)</script>', pagina, re.S)
    if not m:
        return [], 0
    estado = json.loads(m.group(1))
    for v in estado.values():
        prods = isinstance(v, dict) and isinstance(v.get("b"), dict) and v["b"].get("products")
        if isinstance(prods, dict) and "content" in prods:
            return prods["content"], prods.get("totalPages") or 1
    return [], 0


def normalizar(p, bairro):
    attrs = {a.get("type"): a.get("value") for a in p.get("attributes") or []}
    sub = html.unescape(p.get("subPrice") or "")
    area = re.search(r"([\d.,]+)", attrs.get("area_attr") or "")
    quartos = int(re.sub(r"\D", "", attrs.get("bedroom_attr") or "0") or 0)
    vagas = attrs.get("parking_lots_attr")
    slug_bairro = re.sub(r"[^a-z]+", "-", (p.get("neighborhood") or "").split(",")[0].lower()).strip("-")
    return {
        "id": "lopes-" + p["id"],
        "titulo": f"{quartos} qto{'s' if quartos > 1 else ''}" + (f" na {p['street']}" if p.get("street") else f" em {bairro}"),
        "bairro": (p.get("neighborhood") or bairro).split(",")[0].strip(),
        "endereco": p.get("street") or "",
        "quartos": quartos,
        "area_m2": float(area.group(1).replace(",", ".")) if area else None,
        "aluguel": _campo(sub, "Aluguel") or _num(p.get("fullMonthlyPriceFormat")),
        "condominio": _campo(sub, "Condom[ií]nio"),
        "iptu_anual": _campo(sub, "IPTU") * 12,  # a Lopes mostra o IPTU mensal
        "seguro_incendio_anual": 0.0,
        "vaga": (int(re.sub(r"\D", "", vagas) or 0) > 0) if vagas else False,
        "fonte": "Lopes",
        "links": [{"site": "Lopes", "url": f"https://www.lopes.com.br/imovel/{p['id']}/aluguel-apartamento-{quartos}-quartos-rio-de-janeiro-{slug_bairro}"}],
    }


def buscar(bairro, slug, max_paginas=5, pausa=2.0):
    """Todos os apartamentos de 1 e 2 quartos para alugar no bairro."""
    saida, pagina, total = [], 0, 1
    while pagina < min(total, max_paginas):
        url = BASE.format(slug=slug) + (f"?page={pagina}" if pagina else "")
        itens, total = extrair(baixar(url))
        for p in itens:
            a = normalizar(p, bairro)
            if a["quartos"] in (1, 2) and a["bairro"].lower() == bairro.lower():
                saida.append(a)
        pagina += 1
        time.sleep(pausa)
    return saida


if __name__ == "__main__":
    bairro, slug = sys.argv[1], sys.argv[2]
    r = buscar(bairro, slug, max_paginas=int(sys.argv[3]) if len(sys.argv) > 3 else 5)
    print(json.dumps(r, ensure_ascii=False, indent=1))
