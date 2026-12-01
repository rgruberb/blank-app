"""Coleta os anúncios das imobiliárias, acha a localização e gera um arquivo JSON por apartamento.

Uso: python3 coleta/rodar.py <pasta de saída>
Cada arquivo <pasta>/<id>.json é um documento para a coleção "apartamentos" do Artifact.
Os campos do usuário (visto, descartado, observacoes) só são criados para documentos novos.
"""
import json, math, os, subprocess, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone

sys.path.insert(0, os.path.dirname(__file__))
import cema, lopes  # noqa: E402

BAIRROS = {"Botafogo": "botafogo", "Catete": "catete", "Copacabana": "copacabana", "Cosme Velho": "cosme-velho",
           "Flamengo": "flamengo", "Gávea": "gavea", "Glória": "gloria", "Humaitá": "humaita", "Ipanema": "ipanema",
           "Jardim Botânico": "jardim-botanico", "Lagoa": "lagoa", "Laranjeiras": "laranjeiras", "Leblon": "leblon",
           "Leme": "leme", "São Conrado": "sao-conrado", "Urca": "urca"}
METRO = [(-22.9213, -43.1763), (-22.9263, -43.1767), (-22.9311, -43.1780), (-22.9379, -43.1782), (-22.9510, -43.1838),
         (-22.9644, -43.1803), (-22.9675, -43.1867), (-22.9764, -43.1938), (-22.9846, -43.1977), (-22.9840, -43.2066),
         (-22.9838, -43.2156), (-22.9840, -43.2235), (-22.9925, -43.2545)]


def distancia_m(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (*a, *b))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def geocodificar(endereco, bairro, cep=""):
    consultas = [f"{endereco}, {bairro}, Rio de Janeiro, RJ"] + ([f"{cep}, Rio de Janeiro"] if cep else [])
    for q in consultas:
        url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode({"q": q, "format": "json", "limit": 1})
        req = urllib.request.Request(url, headers={"User-Agent": "apartamento-app/1.0"})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                res = json.load(r)
        except Exception:
            res = []
        time.sleep(1.1)
        if res:
            lat, lon = float(res[0]["lat"]), float(res[0]["lon"])
            if -23.01 < lat < -22.91 and -43.28 < lon < -43.15:
                return lat, lon
    return None


def coletar():
    anuncios = []
    anuncios += cema.buscar_zona_sul(pausa=1.5)
    for bairro, slug in [("Botafogo", "botafogo"), ("Copacabana", "copacabana"), ("Ipanema", "ipanema"),
                         ("Leblon", "leblon"), ("Flamengo", "flamengo"), ("Laranjeiras", "laranjeiras")]:
        anuncios += lopes.buscar(bairro, slug, max_paginas=3)
    try:
        sc = subprocess.run(["node", os.path.join(os.path.dirname(__file__), "sergiocastro.js")],
                            capture_output=True, text=True, timeout=900)
        anuncios += json.loads(sc.stdout or "[]")
    except Exception as e:  # a coleta das outras fontes continua
        print("Sérgio Castro falhou:", e, file=sys.stderr)
    unicos = {}
    for a in anuncios:
        unicos.setdefault(a["id"], a)
    return list(unicos.values())


def main(pasta):
    os.makedirs(pasta, exist_ok=True)
    agora = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    anuncios = coletar()
    for a in anuncios:
        pos = geocodificar(a.get("endereco") or "", a["bairro"], a.pop("cep", "")) if a.get("endereco") else None
        a["lat"], a["lon"] = pos if pos else (None, None)
        a["local_aproximado"] = True  # as imobiliárias mostram a rua, sem o número
        a["perto_metro"] = (min(distancia_m(pos, m) for m in METRO) <= 700) if pos else None
        a.update(encontrado_em=agora, ultimo_alerta=agora, atualizado_em=agora,
                 historico_preco=[{"data": agora, "aluguel": a["aluguel"]}],
                 visto=False, descartado=False, observacoes="")
        doc_id = a.pop("id")
        with open(os.path.join(pasta, doc_id + ".json"), "w", encoding="utf-8") as f:
            json.dump(a, f, ensure_ascii=False)
        print(doc_id, a["bairro"], a["quartos"], a["aluguel"], "ok" if pos else "sem localização")
    print(len(anuncios), "anúncios")


if __name__ == "__main__":
    main(sys.argv[1])
