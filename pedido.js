const WHATSAPP = '5533997092035', CHAVE = 'delivery-ibituruna';
const $ = id => document.getElementById(id);
const rs = v => 'R$ ' + v.toFixed(2).replace('.', ',');
const cria = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
// Aberto ou fechado, sempre no horário de Brasília
const NOMES = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function estado(data = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone:'America/Sao_Paulo', weekday:'short', hour:'numeric', minute:'numeric', hourCycle:'h23'}).formatToParts(data).map(x => [x.type, x.value]));
  const dia = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), hora = +p.hour % 24 + p.minute / 60, h = HORAS[dia];
  if (h && hora >= h[0] && hora < h[1]) return {aberto: true, texto: `Aberto agora, até as ${h[1]}h`};
  for (let i = 0; i < 8; i++) { const d = (dia + i) % 7, x = HORAS[d]; if (x && (i || hora < x[0])) return {aberto: false, texto: `Fechado agora, abre ${i === 0 ? 'hoje' : i === 1 ? 'amanhã' : NOMES[d]} às ${x[0]}h`}; }
}
function pintarEstado() { const e = estado(); $('status').textContent = e.texto; $('status').classList.toggle('aberto', e.aberto); $('aviso-fechado').hidden = e.aberto; $('aviso-fechado').textContent = e.texto + '. Você pode enviar o pedido, mas ele só será respondido quando abrir.'; }
pintarEstado(); setInterval(pintarEstado, 60000);
$('horarios').replaceChildren(...[1,2,3,4,5,6,0].map(d => { const l = cria('li'); l.append(cria('span', '', NOMES[d]), cria('span', '', HORAS[d] ? `${HORAS[d][0]}h às ${HORAS[d][1]}h` : 'fechado')); return l; }));
const todos = CARDAPIO.flatMap(c => c.itens.map(i => ({adicionais: c.adicionais || [], escolha: c.escolha, ...i})));
let atual, qtd = 1, cesta = [];

// A cesta guarda só o que foi escolhido; o preço vem sempre do cardápio atual
const preco = l => { const i = todos.find(t => t.nome === l.nome); return i.preco + l.adic.reduce((s, n) => s + i.adicionais.find(a => a[0] === n)[1], 0); };
const vale = l => { try { return Number.isInteger(l.qtd) && l.qtd > 0 && Number.isFinite(preco(l)); } catch { return false; } };
try { cesta = JSON.parse(localStorage.getItem(CHAVE) || '[]').filter(vale); } catch { cesta = []; }
const total = () => cesta.reduce((s, l) => s + preco(l) * l.qtd, 0);
const detalhe = l => [l.escolha, ...l.adic.map(a => '+ ' + a), l.obs && 'Obs.: ' + l.obs].filter(Boolean);

for (const c of CARDAPIO) {
  const s = cria('section'); s.id = c.id; s.append(cria('h2', 'cat', c.nome));
  if (c.capa) { const f = cria('img', 'faixa'); f.src = 'img/' + c.capa[0]; f.alt = c.capa[1]; f.loading = 'lazy'; s.append(f); }
  // com foto vira cartão; sem foto vira linha
  const fotos = cria('div', 'cartoes'), linhas = cria('div', 'linhas');
  for (const i of c.itens) {
    const b = cria('button', 'card'); b.type = 'button';
    if (i.foto) { const f = cria('img'); f.src = 'img/' + i.foto; f.alt = ''; f.loading = 'lazy'; b.append(f); }
    const t = cria('span', 'txt'); t.append(cria('strong', '', i.nome)); if (i.desc) t.append(cria('span', 'desc', i.desc));
    const p = cria('span', 'preco', rs(i.preco)), m = cria('span', 'mais', '+'); m.setAttribute('aria-hidden', 'true'); p.append(m); t.append(p); b.append(t);
    b.onclick = () => abrir(i.nome); (i.foto ? fotos : linhas).append(b);
  }
  s.append(...[fotos, linhas].filter(x => x.children.length)); $('cardapio').append(s);
}

const linhaAtual = () => ({nome: atual.nome, qtd, obs: $('item-obs').value.trim(), escolha: $('item-opcoes').querySelector('input[type=radio]:checked')?.value || '',
  adic: [...$('item-opcoes').querySelectorAll('input[type=checkbox]:checked')].map(x => x.value)});
const pintarItem = () => { $('item-qtd').value = qtd; $('item-add').textContent = 'Adicionar ' + rs(preco(linhaAtual()) * qtd); };
function opcoes(titulo, itens, tipo) {
  const f = cria('fieldset', 'ops'); f.append(cria('legend', '', titulo));
  itens.forEach(([n, v], k) => { const l = cria('label'), i = cria('input'); i.type = tipo; i.name = 'op-' + tipo; i.value = n; i.checked = tipo === 'radio' && !k; l.append(i, cria('span', '', n)); if (v) l.append(cria('b', '', '+ ' + rs(v))); f.append(l); });
  return f;
}
function abrir(nome) {
  atual = todos.find(t => t.nome === nome); qtd = 1;
  $('item-nome').textContent = nome; $('item-desc').textContent = atual.desc || ''; $('item-obs').value = '';
  $('item-opcoes').replaceChildren(...[atual.escolha && opcoes(atual.escolha.titulo, atual.escolha.itens.map(n => [n]), 'radio'), atual.adicionais.length && opcoes('Adicionais', atual.adicionais, 'checkbox')].filter(Boolean));
  pintarItem(); $('item').showModal(); $('item').scrollTop = 0;
}
$('item-opcoes').onchange = pintarItem;
$('item').querySelectorAll('[data-q]').forEach(b => b.onclick = () => { qtd = Math.min(30, Math.max(1, qtd + +b.dataset.q)); pintarItem(); });
$('form-item').onsubmit = () => {
  const n = linhaAtual(), id = l => JSON.stringify([l.nome, l.escolha, l.adic, l.obs]), igual = cesta.find(l => id(l) === id(n));
  igual ? igual.qtd += n.qtd : cesta.push(n); pintar();
};

function pintar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(cesta)); } catch {}
  const n = cesta.reduce((s, l) => s + l.qtd, 0);
  $('barra').hidden = !n; document.body.classList.toggle('tem-pedido', !!n);
  $('barra-qtd').textContent = n + (n === 1 ? ' item' : ' itens'); document.querySelectorAll('.v-total').forEach(e => e.textContent = rs(total()));
  $('vazio').hidden = !!n; $('resumo').hidden = !n;
  document.querySelectorAll('.lista').forEach(ul => ul.replaceChildren(...cesta.map(l => {
    const li = cria('li'), t = cria('div'), q = cria('div', 'qtd');
    t.append(cria('strong', '', l.nome)); detalhe(l).forEach(d => t.append(cria('small', '', d))); t.append(cria('b', '', rs(preco(l) * l.qtd)));
    const bt = (s, d, r) => { const b = cria('button', '', s); b.type = 'button'; b.setAttribute('aria-label', r + ' ' + l.nome); b.onclick = () => { l.qtd += d; if (l.qtd < 1) cesta.splice(cesta.indexOf(l), 1); pintar(); }; return b; };
    q.append(bt('−', -1, l.qtd > 1 ? 'Diminuir' : 'Remover'), cria('span', '', l.qtd), bt('+', 1, 'Aumentar')); li.append(t, q); return li;
  })));
  if (!n && $('pedido').open) $('pedido').close();
}
document.querySelectorAll('[data-pedido]').forEach(b => b.onclick = () => { $('pedido').showModal(); $('pedido').scrollTop = 0; });
document.querySelectorAll('.fechar').forEach(b => b.onclick = () => b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

const f = $('form-pedido');
const campos = () => { const ent = f.modo.value === 'Entrega'; $('campo-end').hidden = $('nota-entrega').hidden = !ent; $('nota-retirada').hidden = ent; f.endereco.required = ent; $('campo-troco').hidden = f.pag.value !== 'Dinheiro'; };
f.addEventListener('change', campos); campos();
function mensagem() {
  const ent = f.modo.value === 'Entrega', troco = f.pag.value === 'Dinheiro' && f.troco.value.trim();
  return ['*Pedido pelo site: Delivery Ibituruna*', '', ...cesta.flatMap(l => [`*${l.qtd}x ${l.nome}* (${rs(preco(l) * l.qtd)})`, ...detalhe(l).map(d => '   ' + d)]), '',
    `*Total: ${rs(total())}*` + (ent ? ' (entrega sem taxa)' : ''), '', 'Nome: ' + f.nome.value.trim(), ent ? 'Entrega: ' + f.endereco.value.trim() : 'Vou retirar no local',
    'Pagamento: ' + f.pag.value + (troco ? ` (troco para ${troco})` : '')].join('\n');
}
f.onsubmit = e => { e.preventDefault(); const u = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(mensagem()); if (!window.open(u, '_blank')) location.href = u; };
pintar();
