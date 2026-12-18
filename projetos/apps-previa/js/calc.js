// Conta do simulador. Mesma lógica descrita no app atual: deságio "por fora" por título,
// prazo = dias até a cobrança (dia útil seguinte se cair em fim de semana/feriado) + D+ (dias úteis).
import { FERIADOS } from './data.js';

const iso = d => d.toISOString().slice(0, 10);
const isUtil = d => d.getDay() !== 0 && d.getDay() !== 6 && !FERIADOS.includes(iso(d));
export const proxUtil = d => { const x = new Date(d); while (!isUtil(x)) x.setDate(x.getDate() + 1); return x; };
const somaUteis = (d, n) => { const x = new Date(d); let k = 0; while (k < n) { x.setDate(x.getDate() + 1); if (isUtil(x)) k++; } return x; };
const dias = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);

export function simular({ data, titulos, c }) {
  const base = new Date(data); base.setHours(12, 0, 0, 0);
  const linhas = titulos.map((t, i) => {
    if (!(t.valor > 0) || !t.venc) return { i, ok: false, ...t };
    const venc = new Date(t.venc); venc.setHours(12, 0, 0, 0);
    const cob = proxUtil(venc), naoUtil = iso(cob) !== iso(venc);
    const dCob = Math.max(0, dias(base, cob));
    const dTot = dias(base, somaUteis(cob, c.dplus));
    const desagio = t.valor * (c.taxa / 100) * dTot / 30;
    return { i, ok: true, ...t, venc, cob, naoUtil, dCob, dias: dTot, desagio, liquido: t.valor - desagio };
  });
  const ok = linhas.filter(l => l.ok);
  const bruto = ok.reduce((s, l) => s + l.valor, 0);
  const desagio = ok.reduce((s, l) => s + l.desagio, 0);
  const sacados = new Set(ok.map(l => (l.sacado || `#${l.i}`).trim().toLowerCase())).size;
  const tac = bruto === 0 ? 0 : bruto <= c.tacLimite ? c.tacAte : c.tacAcima;
  const custos = {
    titulo: { qtd: ok.length, un: c.custoTitulo, v: ok.length * c.custoTitulo },
    ted: { qtd: c.nTed, un: c.ted, v: c.nTed * c.ted },
    serasa: { qtd: sacados, un: c.serasa, v: sacados * c.serasa },
    tac: { v: tac }, outros: { v: c.outros || 0 },
    servico: { v: bruto * (c.servico || 0) / 100 }, iss: { v: bruto * (c.servico || 0) / 100 * (c.iss || 0) / 100 },
    // IOF ao dia (pessoa jurídica): 0,0041% por dia, até 365 dias, mais 0,38% fixo, título a título
    iof: { v: c.iof ? ok.reduce((s, l) => s + l.valor * (0.000041 * Math.min(l.dias, 365) + 0.0038), 0) : 0 },
  };
  const fixos = Object.values(custos).reduce((s, x) => s + x.v, 0);
  const prazo = bruto ? ok.reduce((s, l) => s + l.valor * l.dias, 0) / bruto : 0;
  const prazoSemD = bruto ? ok.reduce((s, l) => s + l.valor * l.dCob, 0) / bruto : 0;
  const liquido = bruto - desagio - fixos - (c.ccNeg || 0);
  const custoTotal = desagio + fixos;
  return {
    linhas, ok, bruto, desagio, fixos, custos, liquido, cc: c.ccNeg || 0, custoTotal, sacados,
    prazo, prazoSemD, taxaCheia: bruto && prazo ? (custoTotal / bruto) / (prazo / 30) * 100 : 0,
    pctLiquido: bruto ? liquido / bruto * 100 : 0, pctDesagio: bruto ? desagio / bruto * 100 : 0, pctCusto: bruto ? custoTotal / bruto * 100 : 0,
    avisos: [
      ...(ok.some(l => l.naoUtil) ? [`${ok.filter(l => l.naoUtil).length} título(s) vencem em fim de semana ou feriado: o GER cobra a partir do dia útil seguinte.`] : []),
      ...linhas.filter(l => !l.ok && (l.valor || l.venc)).map(l => `Título ${l.i + 1}: falta ${!(l.valor > 0) ? 'o valor' : 'o vencimento'}.`),
    ],
  };
}
