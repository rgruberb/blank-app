// Lê os aluguéis residenciais da Sérgio Castro pela página pública (como um visitante, com navegador).
// Uso: node coleta/sergiocastro.js > saida.json
const { chromium } = require('playwright');

const ZS = {
  'botafogo': 'Botafogo', 'catete': 'Catete', 'copacabana': 'Copacabana', 'cosme-velho': 'Cosme Velho',
  'flamengo': 'Flamengo', 'gavea': 'Gávea', 'gloria': 'Glória', 'humaita': 'Humaitá', 'ipanema': 'Ipanema',
  'jardim-botanico': 'Jardim Botânico', 'lagoa': 'Lagoa', 'laranjeiras': 'Laranjeiras', 'leblon': 'Leblon',
  'leme': 'Leme', 'sao-conrado': 'São Conrado', 'urca': 'Urca',
};
const TIPOS = ['apartamento', 'cobertura', 'kitnet', 'flat', 'apart-hotel', 'loft', 'studio'];
const reais = t => t ? Number(t.replace(/\./g, '').replace(',', '.')) : 0;
const espera = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('https://www.sergiocastro.com.br/aluguel/imoveis', { waitUntil: 'networkidle', timeout: 60000 });
  const links = new Set();
  for (let i = 0; i < 10; i++) {
    (await p.$$eval('a[href*="/imovel/aluguel"]', as => as.map(a => a.getAttribute('href')))).forEach(h => links.add(h));
    const prox = await p.$('a[aria-label*="Próx"], li.next a, a:has-text("›"), a:has-text("Próxima")');
    if (!prox) break;
    await prox.click().catch(() => {});
    await p.waitForTimeout(2500);
  }
  const saida = [];
  for (const h of links) {
    // /imovel/aluguel+apartamento+2-quartos+copacabana+rio-de-janeiro+rj+68.00m2+rs4500.00/ID-14911
    const m = h.match(/\/imovel\/aluguel\+([a-z-]+)\+(?:(\d+)-quartos?\+)?([a-z-]+)\+rio-de-janeiro\+rj\+([\d.]+)m2\+rs([\d.]+)\/ID-(\d+)/);
    if (!m) continue;
    const [, tipo, q, slug, area, preco, id] = m;
    const quartos = Number(q || 0);
    if (!ZS[slug] || !TIPOS.includes(tipo) || ![1, 2].includes(quartos)) continue;
    const url = 'https://www.sergiocastro.com.br' + h;
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    const txt = (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
    const cond = txt.match(/Condom[ií]nio:?\s*R\$\s*([\d.,]+)/i);
    const iptu = txt.match(/IPTU:?\s*R\$\s*([\d.,]+)/i);
    const rua = null; // a página não mostra a rua do imóvel (a que aparece é a do escritório)
    saida.push({
      id: 'sergiocastro-' + id,
      titulo: `${quartos} qto${quartos > 1 ? 's' : ''}${rua ? ' na ' + rua[1].trim() : ' em ' + ZS[slug]}`,
      bairro: ZS[slug], endereco: rua ? rua[1].trim() : '', quartos, area_m2: Number(area),
      aluguel: Number(preco), condominio: cond ? reais(cond[1]) : 0,
      // a Sérgio Castro mostra o IPTU mensal
      iptu_anual: iptu ? reais(iptu[1]) * 12 : 0, seguro_incendio_anual: 0,
      vaga: /\b[1-9]\s*vagas?\b/i.test(txt) ? true : null, aceita_pet: null, mobiliado: /mobiliad/i.test(txt) ? true : null,
      fonte: 'Sérgio Castro', links: [{ site: 'Sérgio Castro', url }],
    });
    await espera(2000);
  }
  console.log(JSON.stringify(saida, null, 1));
  await b.close();
})();
