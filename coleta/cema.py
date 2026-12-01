"""Leitor de anúncios de aluguel da CEMA Imobiliária (cemaimobiliaria.com.br).

A página de busca por bairro lista os anúncios; cada anúncio traz os dados
organizados (schema.org RealEstateListing) e o condomínio/IPTU no texto.
"""
import html, json, re, sys, time, urllib.error, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
SITE = "https://www.cemaimobiliaria.com.br"
TIPOS_OK = ("apartamento", "kitnet", "cobertura", "flat", "loft", "studio")


def baixar(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return ""
        raise


def links_do_bairro(slug, max_paginas=5, pausa=2.0):
    vistos = []
    for pag in range(1, max_paginas + 1):
        url = f"{SITE}/imoveis/aluguel/rj/rio-de-janeiro/{slug}" + (f"?page={pag}" if pag > 1 else "")
        s = baixar(url)
        novos = [u for u in dict.fromkeys(re.findall(r'href="(/imovel/[a-z-]+-para-alugar-[^"]+)"', s)) if u not in vistos]
        vistos += novos
        time.sleep(pausa)
        if not novos or f"page={pag + 1}" not in s:
            break
    # a busca de um bairro sem imóveis devolve imóveis de outros bairros: confira o bairro no endereço
    return [SITE + u for u in vistos
            if u.split("/")[2].split("-para-")[0] in TIPOS_OK and f"-para-alugar-{slug}-rio-de-janeiro" in u]


def _reais(txt):
    return float(txt.replace(".", "").replace(",", ".")) if txt else 0.0


def ler_anuncio(url, bairro):
    s = baixar(url)
    dados = None
    for bloco in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            d = json.loads(bloco)
        except ValueError:
            continue
        if d.get("@type") == "RealEstateListing":
            dados = d
    if not dados:
        return None
    sobre, oferta = dados.get("about") or {}, dados.get("offers") or {}
    endereco = (sobre.get("address") or {})
    feats = {f.get("name", "").lower(): f.get("value") for f in sobre.get("amenityFeature") or []}
    texto = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s)))
    cond = re.search(r"R\$\s*([\d.,]+)\s*Condom[ií]nio", texto)
    iptu = re.search(r"R\$\s*([\d.,]+)\s*IPTU/m[êe]s\s*(?:\((\d+)x\))?", texto)
    vaga = re.search(r"(\d+)\s*Vagas?", texto)
    quartos = int(sobre.get("numberOfBedrooms") or sobre.get("numberOfRooms") or 0)
    codigo = url.rstrip("/").split("/")[-1]
    rua = endereco.get("streetAddress") or ""
    return {
        "id": "cema-" + codigo,
        "titulo": f"{quartos} qto{'s' if quartos != 1 else ''}" + (f" na {rua}" if rua else f" em {bairro}"),
        "bairro": bairro,
        "endereco": rua,
        "cep": endereco.get("postalCode") or "",
        "quartos": quartos,
        "area_m2": (sobre.get("floorSize") or {}).get("value"),
        "aluguel": float(oferta.get("price") or 0),
        "condominio": _reais(cond.group(1)) if cond else 0.0,
        "iptu_anual": _reais(iptu.group(1)) * int(iptu.group(2) or 12) if iptu else 0.0,  # parcelas informadas, senão 12
        "seguro_incendio_anual": 0.0,
        "vaga": (int(vaga.group(1)) > 0) if vaga else None,
        "aceita_pet": True if feats.get("aceita pet") else None,
        "mobiliado": True if feats.get("mobiliado") else None,
        "fonte": "CEMA",
        "links": [{"site": "CEMA", "url": url}],
    }


def buscar(bairro, slug, pausa=2.0):
    saida = []
    for url in links_do_bairro(slug, pausa=pausa):
        a = ler_anuncio(url, bairro)
        time.sleep(pausa)
        if a and a["quartos"] in (1, 2) and a["aluguel"] > 0:
            saida.append(a)
    return saida


ZONA_SUL = {"botafogo": "Botafogo", "catete": "Catete", "copacabana": "Copacabana", "cosme-velho": "Cosme Velho",
            "flamengo": "Flamengo", "gavea": "Gávea", "gloria": "Glória", "humaita": "Humaitá", "ipanema": "Ipanema",
            "jardim-botanico": "Jardim Botânico", "lagoa": "Lagoa", "laranjeiras": "Laranjeiras", "leblon": "Leblon",
            "leme": "Leme", "sao-conrado": "São Conrado", "urca": "Urca"}


def buscar_zona_sul(max_paginas=15, pausa=2.0):
    """Lê a lista de todos os aluguéis da CEMA no Rio e fica com os de 1–2 quartos na Zona Sul."""
    links = []
    for pag in range(1, max_paginas + 1):
        s = baixar(f"{SITE}/imoveis/aluguel/rj/rio-de-janeiro" + (f"?page={pag}" if pag > 1 else ""))
        novos = [u for u in dict.fromkeys(re.findall(r'href="(/imovel/[a-z-]+-para-alugar-[^"]+)"', s)) if u not in links]
        links += novos
        time.sleep(pausa)
        if not novos:
            break
    saida = []
    for u in links:
        m = re.match(r"/imovel/([a-z]+)-para-alugar-([a-z-]+)-rio-de-janeiro/", u)
        if not m or m.group(1) not in TIPOS_OK or m.group(2) not in ZONA_SUL:
            continue
        a = ler_anuncio(SITE + u, ZONA_SUL[m.group(2)])
        time.sleep(pausa)
        if a and a["quartos"] in (1, 2) and a["aluguel"] > 0:
            saida.append(a)
    return saida


if __name__ == "__main__":
    print(json.dumps(buscar(sys.argv[1], sys.argv[2]), ensure_ascii=False, indent=1))
