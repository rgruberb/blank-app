// Moldura de cada referência: barra lateral + topo. O conteúdo de cada app entra em [data-page].
import { icon, esc } from './ui.js';
import { USER } from './data.js';

export const APPS = [
  { id: 'assertiva', nome: 'Portal Assertiva', curto: 'Assertiva', icon: 'upload', area: 'Cobrança e boletos' },
  { id: 'fluxo', nome: 'Fluxo & Instruções', curto: 'Fluxo', icon: 'flow', area: 'Operação' },
  { id: 'simulador', nome: 'Simulador de Borderô', curto: 'Simulador', icon: 'calc', area: 'Operação' },
];
export const REFS = [
  { id: 'resolva', nome: 'Seda', ref: 'REF-0276' },
  { id: 'synthex', nome: 'Névoa', ref: 'REF-0262' },
  { id: 'orbit', nome: 'Órbita', ref: 'REF-0237' },
];
const logo = '<img src="assets/logo-previa.png" alt="" width="28" height="28">';

function navList(app, screens, screen, cls = 'nv') {
  return screens.map(s => s.group ? `<p class="nv-group">${esc(s.group)}</p>` :
    `<a class="${cls}" href="#${app.id}/{ref}/${s.id}" ${s.id === screen ? 'aria-current="page"' : ''}>${icon(s.icon)}<span>${esc(s.label)}</span>${s.badge != null ? `<b class="bdg">${s.badge}</b>` : ''}</a>`).join('');
}

// ---------- Seda (REF-0276): moldura de vidro sobre seda grafite, barra lateral longa
function resolva({ app, screens, screen, title }) {
  return `
  <div class="frame">
    <aside class="side">
      <a class="brand" href="#">${logo}<span>previa</span></a>
      <button class="ws press" data-act="apps" aria-haspopup="menu">${icon(app.icon)}<span><b>${esc(app.nome)}</b><small>${esc(app.area)}</small></span>${icon('chev')}</button>
      <nav aria-label="${esc(app.nome)}">${navList(app, screens, screen)}</nav>
      <p class="nv-group">Hub Previa</p>
      <nav aria-label="Outros apps">${APPS.filter(a => a.id !== app.id).map(a => `<a class="nv" href="#${a.id}/{ref}">${icon(a.icon)}<span>${esc(a.nome)}</span></a>`).join('')}
        <a class="nv" href="#" data-act="hub">${icon('grid')}<span>Voltar ao Hub</span></a></nav>
    </aside>
    <div class="main">
      <header class="top">
        <nav class="crumb" aria-label="Caminho"><span>${esc(app.curto)}</span><i>/</i><b>${esc(title)}</b></nav>
        <span class="spacer"></span>
        <div class="seg sm" role="group" aria-label="Modo"><button aria-pressed="true">Operação</button><button data-act="noop">Gestão</button></div>
        <button class="search press" data-act="search">${icon('search')}<span>Buscar</span><kbd>Ctrl K</kbd></button>
        <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <button class="icon-btn press" data-act="theme" aria-label="Trocar tema">${icon('sun')}</button>
        <button class="av press" data-act="user" aria-label="${esc(USER.nome)}">${USER.iniciais}</button>
      </header>
      <div class="page" data-page tabindex="-1"></div>
      <footer class="foot">Protótipo · dados de exemplo · nada é gravado no GER nem no WinFact</footer>
    </div>
  </div>`;
}

// ---------- Névoa (REF-0262): claro, barra lateral com busca, atalhos em tiles e árvore com contagens
function synthex({ app, screens, screen, title, tree = [] }) {
  return `
  <div class="frame">
    <aside class="side">
      <a class="brand" href="#">${logo}<span>Previa · ${esc(app.nome)}</span></a>
      <label class="sbox">${icon('search')}<span class="sr">Buscar</span><input type="search" placeholder="Buscar no app" data-act="sidesearch"></label>
      <div class="tiles">
        <a class="tile" href="#" data-act="hub">${icon('home')}<span>Hub</span></a>
        <a class="tile" href="#${app.id}/{ref}" ${screen === screens.find(s => s.id)?.id ? 'aria-current="page"' : ''}>${icon(app.icon)}<span>${esc(app.curto)}</span></a>
      </div>
      <div class="tree">
        <p class="t-h">${icon('layers')}<span>Telas</span></p>
        ${navList(app, screens, screen, 'nv t-i')}
        ${tree.map(g => `<p class="t-h">${icon(g.icon || 'chart')}<span>${esc(g.label)}</span></p>${g.items.map(i => `<button class="t-i nv" data-tree="${esc(i.v)}" ${i.on ? 'aria-pressed="true"' : ''}>${icon('chevr', 'tw')}<span>${esc(i.label)}</span>${i.n != null ? `<b class="bdg">${i.n}</b>` : ''}</button>`).join('')}`).join('')}
        <p class="t-h">${icon('grid')}<span>Outros apps</span></p>
        ${APPS.filter(a => a.id !== app.id).map(a => `<a class="nv t-i" href="#${a.id}/{ref}">${icon('chevr', 'tw')}<span>${esc(a.nome)}</span></a>`).join('')}
      </div>
      <div class="side-foot">
        <div class="mini-btns"><button class="press" data-act="theme" aria-label="Trocar tema">${icon('sun')}</button><button class="press" data-act="noop" aria-label="Fontes de dados">${icon('db')}</button><button class="press" data-act="noop" aria-label="Ajustes">${icon('cog')}</button><button class="press" data-act="help" aria-label="Como funciona">${icon('info')}</button></div>
        <div class="me"><button class="btn dark" data-act="feedback">${icon('feedback')}Enviar sugestão</button><button class="av press" data-act="user" aria-label="${esc(USER.nome)}">${USER.iniciais}</button></div>
      </div>
    </aside>
    <div class="main">
      <nav class="menubar" aria-label="Menu">${screens.filter(s => s.id).map(s => `<a href="#${app.id}/{ref}/${s.id}" ${s.id === screen ? 'aria-current="page"' : ''}>${esc(s.label)}</a>`).join('')}<a href="#" data-act="help">Ajuda</a></nav>
      <div class="sheet">
        <header class="top">
          <a class="icon-btn press" href="#" data-act="hub" aria-label="Voltar ao Hub">${icon('back')}</a>
          <h1>${esc(title)}</h1>
          <span class="spacer"></span>
          <button class="pill-btn press" data-act="refresh">Atualizar ${icon('refresh')}</button>
        </header>
        <div class="page" data-page tabindex="-1"></div>
      </div>
    </div>
  </div>`;
}

// ---------- Órbita (REF-0237): escuro profundo, barra lateral com seções e cartão de resumo no rodapé
function orbit({ app, screens, screen, title, sideCard = '' }) {
  return `
  <div class="frame">
    <aside class="side">
      <a class="brand" href="#">${logo}<span>${esc(app.curto)}</span></a>
      <button class="ws press" data-act="apps" aria-haspopup="menu"><i>${icon(app.icon)}</i><span><b>Previa</b><small>${esc(app.area)}</small></span>${icon('chev')}</button>
      <nav aria-label="${esc(app.nome)}">${navList(app, screens, screen)}</nav>
      <p class="nv-group">Outros apps</p>
      <nav aria-label="Outros apps">${APPS.filter(a => a.id !== app.id).map(a => `<a class="nv" href="#${a.id}/{ref}">${icon(a.icon)}<span>${esc(a.curto)}</span></a>`).join('')}<a class="nv" href="#" data-act="hub">${icon('grid')}<span>Hub Previa</span></a></nav>
      <span class="spacer"></span>
      ${sideCard}
      <div class="me"><span class="av">${USER.iniciais}</span><span><b>${esc(USER.nome)}</b><small>${esc(USER.perfil)} · ${esc(USER.setor)}</small></span><button class="icon-btn sm press" data-act="user" aria-label="Conta">${icon('dots')}</button></div>
    </aside>
    <div class="main">
      <header class="top">
        <nav class="crumb" aria-label="Caminho"><span>${esc(app.curto)}</span><i>/</i><b>${esc(title)}</b></nav>
        <span class="spacer"></span>
        <button class="search press" data-act="search">${icon('search')}<span>Buscar cedente, proposta ou título</span><kbd>Ctrl K</kbd></button>
        <span class="synced">${icon('refresh')}Atualizado 10:47</span>
        <button class="icon-btn press" data-act="bell" aria-label="Avisos">${icon('bell')}</button>
        <button class="av press" data-act="user" aria-label="${esc(USER.nome)}">${USER.iniciais}</button>
      </header>
      <div class="page" data-page tabindex="-1"></div>
    </div>
  </div>`;
}

export const SHELLS = { resolva, synthex, orbit };
