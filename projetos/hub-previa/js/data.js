// Dados do protótipo do HUB PREVIA. Fonte: Mapa_HUB_PREVIA.md (levantamento de 17/12/2026, só leitura).
// Os links seguem os do hub atual; HUB_BASE aponta para o servidor interno.
export const HUB_BASE = 'http://10.64.16.135:8090';
const port = (p, path = '/') => `http://10.64.16.135:${p}${path}`;

// "pose" = como o logo 3D reage ao hover do módulo:
//   ry/rx: giro (rad) · wave: amplitude da ondulação das faixas · speed: ritmo
//   lead: qual faixa puxa a onda (1 de cima, 2 do meio, 3 de baixo, 0 = juntas) · tone: cor da luz de recorte
export const CATEGORIES = [
  { id: 'risco', nome: 'Risco e monitoramento', curto: 'Risco', tone: '#ff5a4f', wave: 0.9, speed: 2.4 },
  { id: 'operacao', nome: 'Operação', curto: 'Operação', tone: '#ffb35c', wave: 0.55, speed: 1.6 },
  { id: 'cobranca', nome: 'Cobrança e boletos', curto: 'Cobrança', tone: '#f2d28a', wave: 0.45, speed: 1.2 },
  { id: 'lastro', nome: 'Lastro e documentos', curto: 'Lastro', tone: '#9fc4ff', wave: 0.35, speed: 0.9 },
  { id: 'comercial', nome: 'BI e comercial', curto: 'BI e comercial', tone: '#7fe0c0', wave: 0.6, speed: 1.9 },
];

export const MODULES = [
  { id: 'red-flags', nome: 'Dashboard Red Flags', cat: 'risco', icon: 'flag', href: `${HUB_BASE}/abrir/red_flags`,
    desc: 'Auditoria da carteira e sinais de risco por cedente para o comitê de crédito.', quem: 'Diretoria, cobrança, contratos' },
  { id: 'atrasos', nome: 'Atrasos Nervosos', cat: 'risco', icon: 'alert', href: port(8091, '/atrasos-nervosos'),
    desc: 'Atrasos críticos e provisão (PDD) acompanhados de perto.', quem: 'Diretoria', nota: 'Pede login próprio' },
  { id: 'riskai', nome: 'RiskAI', cat: 'risco', icon: 'sparkle', href: port(5000),
    desc: 'Previsão de PDD e de risco da carteira com modelo de IA.', quem: 'Diretoria' },
  { id: 'serasa', nome: 'Monitore Serasa', cat: 'risco', icon: 'bell', href: `${HUB_BASE}/abrir/monitore`,
    desc: 'Alertas do Serasa Monitore sobre cedentes e sacados da carteira.', quem: 'Diretoria, contratos' },

  { id: 'fluxo', nome: 'Fluxo & Instruções', cat: 'operacao', icon: 'flow', href: `${HUB_BASE}/abrir/instrucoes`, fav: true,
    desc: 'Espelho das operações do GER e pedidos de prorrogação, baixa, quitação e abatimento.', quem: 'Quase todos os operadores' },
  { id: 'oposicao', nome: 'Oposição e Confirmação', cat: 'operacao', icon: 'check', href: `${HUB_BASE}/abrir/oposicao2`,
    desc: 'Operações em oposição e a confirmar, com comentários e lembretes por grupo e duplicata.', quem: 'Comercial, gerentes, diretoria' },
  { id: 'simulador', nome: 'Simulador de Borderô', cat: 'operacao', icon: 'calc', href: `${HUB_BASE}/abrir/simulador`,
    desc: 'Simula a operação com taxa, D+, custo por título e TED, inclusive para prospect.', quem: 'Comercial, tesouraria, diretoria' },

  { id: 'cobranca', nome: 'Portal de Cobrança', cat: 'cobranca', icon: 'wallet', href: port(8080, '/cobranca'),
    desc: 'Processa lotes de lastros e DACTEs para a cobrança.', quem: 'Cobrança' },
  { id: 'boletos-prev', nome: 'Boletos Preventiva', cat: 'cobranca', icon: 'receipt', href: port(8002),
    desc: 'Gera boletos preventivos e agenda o envio diário das 9h.', quem: 'Cobrança' },
  { id: 'boletos-hr', nome: 'Atualização Boletos HR', cat: 'cobranca', icon: 'calendar', href: `${HUB_BASE}/abrir/boletos_hr`,
    desc: 'Aniversários de CCB e correção por TR na base Duplicatas HR.', quem: 'Cobrança' },
  { id: 'assertiva', nome: 'Portal Assertiva', cat: 'cobranca', icon: 'upload', href: port(8001),
    desc: 'Transforma o TXT do WinFact em grupos de sacados no layout do cliente.', quem: 'Cobrança' },

  { id: 'conferencia', nome: 'Conferência de Lastro', cat: 'lastro', icon: 'folder', href: `${HUB_BASE}/abrir/conferencia`,
    desc: 'Confere se cada sacado da proposta tem contrato, nota e DACTE, e gera as pendências em PDF.', quem: 'Comercial, cobrança' },
  { id: 'renomeador', nome: 'Renomeador de Lastro', cat: 'lastro', icon: 'filepen', href: `${HUB_BASE}/abrir/renomeador`,
    desc: 'Renomeia os PDFs de lastro pela planilha de pendência e devolve um .zip com o de-para.', quem: 'Cobrança' },

  { id: 'bi-winfact', nome: 'BI WinFact', cat: 'comercial', icon: 'chart', href: port(8502),
    desc: 'Resultado financeiro, top cedentes e sacados, liquidez e indicadores.', quem: 'Diretoria' },
  { id: 'bi-cedentes', nome: 'BI Cedentes', cat: 'comercial', icon: 'users', href: port(8503),
    desc: 'Faturamento, sacados e recompra por grupo de cedentes.', quem: 'Diretoria' },
  { id: 'carteira', nome: 'Carteira 360', cat: 'comercial', icon: 'briefcase', href: `${HUB_BASE}/ir/carteira360`, fav: true,
    desc: 'Carteira por gerente: cobertura de visitas, clientes esfriando e agenda.', quem: 'Comercial e gerentes' },
  { id: 'crm', nome: 'CRM Prospecção', cat: 'comercial', icon: 'target', href: port(5001),
    desc: 'Funil de prospecção de novos cedentes.', quem: 'Diretoria' },
];

// Pose de cada módulo: espalha os ângulos dentro da categoria para que cada um tenha a sua.
const catIndex = Object.fromEntries(CATEGORIES.map((c, i) => [c.id, i]));
const seen = {};
MODULES.forEach(m => {
  const c = CATEGORIES[catIndex[m.cat]];
  const k = (seen[m.cat] = (seen[m.cat] ?? -1) + 1);
  const ci = catIndex[m.cat];
  m.pose = {
    ry: -0.42 + ci * 0.2 + k * 0.06,          // da esquerda (risco) para a direita (comercial)
    rx: (k % 2 ? 0.14 : -0.1) + ci * 0.02,
    wave: c.wave * (1 + k * 0.12),
    speed: c.speed * (1 + k * 0.08),
    lead: (k % 3) + 1,
    tone: c.tone,
  };
});

export const USER = { nome: 'Rafael', iniciais: 'RA', perfil: 'Administrador', setor: 'Time IA' };

// Ícones de traço (24×24, stroke 1.75), no lugar dos emojis do hub atual.
export const ICONS = {
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  alert: '<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.5"/><path d="M12 17.2v.1"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.3 6.3 2.1 2.1M15.6 15.6l2.1 2.1M6.3 17.7l2.1-2.1M15.6 8.4l2.1-2.1"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  flow: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
  check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="4" y="8" width="16" height="11" rx="2.5"/><path d="M16 13.5h.01"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  upload: '<path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/>',
  folder: '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z"/><path d="m9 13.5 2 2 4-4"/>',
  filepen: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/><path d="M14 3v5h5"/><path d="M14 3l5 5v3"/><path d="m17.5 14.5 2 2-4.5 4.5h-2v-2Z"/>',
  chart: '<path d="M4 4v16h16"/><path d="m7.5 14.5 3.5-4 3 3 5-6"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.8"/><path d="M17 14.3a5.5 5.5 0 0 1 3.5 5.2"/>',
  briefcase: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M3.5 12.5h17"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r=".6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/>',
  arrow: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>',
  star: '<path d="m12 4 2.4 5 5.4.7-4 3.8 1 5.4L12 16.3 7.2 18.9l1-5.4-4-3.8 5.4-.7Z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/>',
  logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16.5 5.5 12 10 7.5"/><path d="M5.5 12H15"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
};
export const icon = (name, cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
