// Dados FICTÍCIOS para o protótipo. Nenhum cedente, sacado, pessoa, conta ou valor é real.
let seed = 20261218;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = a => a[Math.floor(rnd() * a.length)];
const money = (a, b) => Math.round((a + rnd() * (b - a)) * 100) / 100;

export const NOW = (() => { const d = new Date(); d.setHours(10, 47, 35, 0); return d; })();
const at = (h, m) => { const d = new Date(NOW); d.setHours(h, m, 0, 0); return d; };

export const USER = { nome: 'Usuário Exemplo', iniciais: 'UE', perfil: 'Administrador', setor: 'Time IA' };
export const GERENTES = ['Gabriel Rocha', 'Helena Duarte', 'Igor Teles', 'Joana Ribas', 'Lucas Amaral', 'Marina Soares', 'Nicolas Faria'];
export const EMPRESAS = ['FIDC', 'FIDC HR', 'PREVIA'];

// ---------------- Fluxo de operações (espelho do GER)
// quem: pessoa = alguém precisa mover · sistema = o GER move sozinho · fim = acabou
export const ETAPAS = [
  { id: 'digitando', n: '1', nome: 'Digitando', quem: 'pessoa', area: 'Comercial' },
  { id: 'finalizada', n: '2', nome: 'Proposta finalizada', quem: 'sistema', area: 'Comercial' },
  { id: 'comercial', n: '3', nome: 'Análise comercial', quem: 'pessoa', area: 'Comercial' },
  { id: 'diretoria', n: '4', nome: 'Análise diretoria', quem: 'pessoa', area: 'Diretoria' },
  { id: 'tesouraria', n: '5', nome: 'Tesouraria', quem: 'pessoa', area: 'Tesouraria' },
  { id: 'tesconf', n: '5.1', nome: 'Tesouraria conf.', quem: 'sistema', area: 'Tesouraria' },
  { id: 'cobranca', n: '6', nome: 'Cobrança', quem: 'pessoa', area: 'Cobrança' },
  { id: 'assinar', n: '7', nome: 'Subiu p/ assinar', quem: 'sistema', area: 'Assinatura' },
  { id: 'assinado', n: '8', nome: 'Assinado cedente', quem: 'sistema', area: 'Assinatura' },
  { id: 'pago', n: '9', nome: 'Pago', quem: 'fim', area: 'Pago' },
  { id: 'simples', n: '', nome: 'Cobrança simples', quem: 'fim', area: 'Pago' },
  { id: 'rejeitado', n: '', nome: 'Rejeitado borderô', quem: 'fim', area: 'Fim' },
  { id: 'pendente', n: '', nome: 'Pendente autorização', quem: 'pessoa', area: 'Diretoria' },
];
export const ETAPA = Object.fromEntries(ETAPAS.map(e => [e.id, e]));
export const AREAS_FLUXO = ['Comercial', 'Diretoria', 'Tesouraria', 'Cobrança', 'Assinatura', 'Pago'];
const QUEM_AREA = { Comercial: () => pick(GERENTES), Diretoria: () => 'Diretoria', Tesouraria: () => 'Tesouraria', Cobrança: () => 'Cobrança' };

const DIST = ['pago', 'pago', 'pago', 'pago', 'cobranca', 'cobranca', 'assinar', 'assinado', 'tesouraria', 'tesouraria', 'tesconf', 'diretoria', 'diretoria', 'diretoria', 'comercial', 'comercial', 'finalizada', 'digitando', 'pendente', 'simples'];
export const PROPOSTAS = DIST.map((st, i) => {
  const e = ETAPA[st], idx = ETAPAS.indexOf(e);
  const proposto = money(18000, 420000), aprovado = idx >= 3 && st !== 'pendente' ? Math.round(proposto * (0.82 + rnd() * 0.18) * 100) / 100 : 0;
  const pago = st === 'pago' || st === 'simples' ? Math.round(aprovado * (0.9 + rnd() * 0.08) * 100) / 100 : 0;
  const entrou = at(8 + Math.floor(rnd() * 2), Math.floor(rnd() * 60));
  const parada = st === 'pago' || st === 'simples' || st === 'rejeitado' ? 0 : Math.round(4 + rnd() * (e.quem === 'pessoa' ? 190 : 40));
  const gerente = GERENTES[i % GERENTES.length];
  // linha do tempo até a etapa atual
  const caminho = ETAPAS.slice(0, Math.min(idx, 9) + 1).filter(x => !['simples', 'rejeitado', 'pendente'].includes(x.id) || x.id === st);
  let t = new Date(entrou);
  const tl = caminho.map((x, k) => {
    const ficou = k === caminho.length - 1 ? parada : Math.round(1 + rnd() * 25);
    const ev = { etapa: x.id, quando: new Date(t), ficou, atual: k === caminho.length - 1,
      por: x.quem === 'sistema' ? 'automático' : x.area === 'Comercial' ? gerente : `${x.area} (exemplo)`, nosso: x.id === 'diretoria' || x.id === 'assinar' };
    t = new Date(t.getTime() + ficou * 60e3);
    return ev;
  });
  return {
    id: 48210 + i * 7, cedente: `Cedente Exemplo ${String(i + 1).padStart(2, '0')}`, gerente,
    empresa: EMPRESAS[i % 5 === 0 ? 1 : i % 3 === 0 ? 2 : 0], risco: pick(['baixo', 'baixo', 'médio', 'alto']),
    proposto, aprovado, pago, bordero: idx >= 4 ? 90310 + i * 3 : null, status: st,
    parada, espera: e.quem === 'pessoa' ? (QUEM_AREA[e.area]?.() || e.area) : e.quem === 'sistema' ? 'sistema' : null,
    recado: i === 11 ? 'Cliente pediu para antecipar o pagamento para hoje.' : i === 4 ? 'Conferir a duplicata 3 antes de liberar.' : '',
    tl, titulos: 2 + Math.floor(rnd() * 14),
    tes: { taxa: dec2(2.6 + rnd() * 1.4), dplus: 2 + Math.floor(rnd() * 2), criterio: 17, tac: 285, serasa: 9 * (1 + Math.floor(rnd() * 5)), ted: 21.7, boleto: 0, cheque: 0, saldo: 'recuperar tudo', reter: 'não reter', sobra: 'pagar ao cliente' },
  };
});
function dec2(v) { return Math.round(v * 100) / 100; }
PROPOSTAS.forEach(p => { p.liquido = Math.round((p.aprovado || p.proposto) * 0.948 * 100) / 100; p.aPagar = p.liquido; });

// série do dia para gráficos: valor proposto que entrou no fluxo por hora
export const HORAS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
export const SERIE_DIA = (() => {
  const acc = []; let v = 0;
  HORAS.forEach(h => { v += h <= 10 ? PROPOSTAS.filter(p => p.tl[0].quando.getHours() === h).reduce((s, p) => s + p.proposto, 0) : 0; acc.push(h <= 10 ? v : null); });
  return acc;
})();
// mesma janela, últimas 4 semanas (média por hora) para comparação
export const SERIE_MEDIA = HORAS.map((h, i) => Math.round((i + 1) * 820000 + Math.sin(i) * 60000));

// ---------------- Fila de instruções
export const FILA_STATUS = [
  { id: 'simulacao', nome: 'Simulação' }, { id: 'ag_dir', nome: 'Aguardando diretoria' }, { id: 'ag_cob', nome: 'Aguardando cobrança' },
  { id: 'diverg', nome: 'Divergência com o GER' }, { id: 'rej_dir', nome: 'Rejeitada diretoria' }, { id: 'rej_cob', nome: 'Rejeitada cobrança' }, { id: 'exec', nome: 'Executada' },
];
export const TIPOS = ['Prorrogação', 'Abatimento', 'Quitação', 'Baixa', 'Protesto'];
const LOTE_ST = ['ag_dir', 'ag_dir', 'ag_cob', 'exec', 'exec', 'exec', 'diverg', 'simulacao', 'rej_dir', 'ag_cob'];
export const LOTES = LOTE_ST.map((st, i) => {
  const tipo = TIPOS[i % 5 === 4 ? 4 : i % 4], n = 1 + Math.floor(rnd() * 5);
  const titulos = Array.from({ length: n }, (_, k) => {
    const valor = money(1800, 48000), dias = 7 + Math.floor(rnd() * 40), venc = new Date(NOW.getTime() + dias * 864e5);
    return { n: `${30120 + i * 13 + k}-${k + 1}`, cobranca: pick(['Registrada', 'Simples']), sacado: `Sacado Exemplo ${String(i * 3 + k + 1).padStart(2, '0')}`,
      cnpj: '00.000.000/0001-00', valor, status: st === 'exec' ? 'exec' : st, detalhe: tipo === 'Prorrogação' ? `novo venc. ${venc.toLocaleDateString('pt-BR')} (${dias} dias) · taxa 0,${30 + Math.floor(rnd() * 60)}%` : tipo === 'Abatimento' ? `abater ${Math.round(5 + rnd() * 20)}%` : tipo.toLowerCase() };
  });
  const total = titulos.reduce((s, t) => s + t.valor, 0);
  return { id: 1840 + i, tipo, status: st, cedente: `Cedente Exemplo ${String(2 + i * 2).padStart(2, '0')}`, solicitante: GERENTES[(i + 2) % GERENTES.length],
    criada: new Date(NOW.getTime() - (i * 47 + 12) * 60e3), titulos, total, custo: Math.round(total * 0.004 * 100) / 100,
    ccDevedor: i === 1 ? 12345.67 : i === 6 ? 3120.4 : 0, mercadoria: rnd() > 0.3, conf: pick(['e-mail', 'oposição', 'e-mail']),
    motivo: pick(['Cliente pediu mais prazo por atraso na entrega.', 'Acordo comercial: desconto por pagamento antecipado.', 'Título pago direto ao cedente.', 'Divergência de valor na nota.']) };
});

// títulos disponíveis para Nova solicitação (busca fictícia)
export const TITULOS_BUSCA = Array.from({ length: 9 }, (_, k) => ({
  n: `31${400 + k * 7}-${(k % 3) + 1}`, sacado: `Sacado Exemplo ${String(40 + k).padStart(2, '0')}`, valor: money(2500, 36000),
  venc: new Date(NOW.getTime() + (5 + k * 6) * 864e5), cobranca: k % 3 ? 'Registrada' : 'Simples',
}));

// ---------------- Simulador
export const SIM_PADRAO = { taxa: 3.2, dplus: 3, custoTitulo: 7.65, ted: 21.7, nTed: 1, serasa: 9, tacAte: 285, tacAcima: 349, tacLimite: 4999.99, outros: 0, servico: 0, iss: 0, iof: false, ccNeg: 0 };
export const SIM_TITULOS = [
  { valor: 10000, dias: 34, sacado: 'Sacado Exemplo 01' },
  { valor: 15000, dias: 66, sacado: 'Sacado Exemplo 02' },
  { valor: 20000, dias: 92, sacado: 'Sacado Exemplo 03' },
];
export const SIM_SALVAS = Array.from({ length: 13 }, (_, i) => ({
  id: i + 1, cedente: i % 4 === 3 ? `Prospect Exemplo ${String.fromCharCode(65 + i)}` : `Cedente Exemplo ${String(30 + i).padStart(2, '0')}`,
  quando: new Date(NOW.getTime() - (i * 6.3 + 0.4) * 864e5), por: GERENTES[i % GERENTES.length], bruto: money(20000, 380000), liquido: 0, taxa: dec2(2.7 + rnd()), titulos: 2 + Math.floor(rnd() * 12),
}));
SIM_SALVAS.forEach(s => (s.liquido = Math.round(s.bruto * (0.9 + rnd() * 0.05) * 100) / 100));
export const CEDENTES_BUSCA = Array.from({ length: 12 }, (_, i) => ({ nome: `Cedente Exemplo ${String(i + 1).padStart(2, '0')}`, cnpj: '00.000.000/0001-00', taxa: dec2(2.8 + rnd() * 0.9), dplus: 2 + (i % 2) }));

// feriados nacionais (para a cobrança no dia útil seguinte)
export const FERIADOS = ['2026-12-25', '2027-01-01', '2027-02-08', '2027-02-09', '2027-03-26', '2027-04-21', '2027-05-01', '2027-05-27', '2027-09-07', '2027-10-12', '2027-11-02', '2027-11-15', '2027-11-20', '2027-12-25'];

// ---------------- Portal Assertiva
export const ASSERT_HIST = Array.from({ length: 14 }, (_, i) => {
  const arquivos = 1 + Math.floor(rnd() * 4), linhas = 300 + Math.floor(rnd() * 4200), grupos = 3 + Math.floor(rnd() * 18);
  const erro = i === 3 || i === 9;
  return { id: 712 - i, quando: new Date(NOW.getTime() - (i * 1.7 + 0.2) * 864e5), por: GERENTES[(i + 4) % GERENTES.length], arquivos, linhas,
    sacados: Math.round(linhas * 0.62), grupos, incluidos: erro ? Math.round(linhas * 0.41) : Math.round(linhas * (0.55 + rnd() * 0.1)), erro, seg: 4 + Math.floor(rnd() * 40) };
});
// atividade dos últimos 30 dias (para o calendário)
export const ASSERT_30 = Array.from({ length: 30 }, (_, i) => ({ dia: new Date(NOW.getTime() - (29 - i) * 864e5), n: [0, 0, 1, 2, 0, 1, 3, 0, 0, 2, 1, 0, 4, 2, 0, 0, 1, 1, 0, 2, 3, 0, 0, 1, 2, 0, 1, 0, 2, 1][i] }));
export const ARQ_EXEMPLO = [
  { nome: 'cliente_exemplo_01.txt', tam: 184320 }, { nome: 'cliente_exemplo_02.txt', tam: 96256 }, { nome: 'cliente_exemplo_03.txt', tam: 412160 },
];
