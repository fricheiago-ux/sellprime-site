/* Home (refeita em 02/12/2026, ajustes da reunião de 23/11): a busca do topo só leva à galeria (imoveis.html), que tem
   o mapa e os demais filtros. Aqui ficam: as sugestões do campo "Onde", o envio limpo do formulário, a contagem das
   categorias e o carrossel de duas fileiras "Imóveis que merecem ser vistos". A SellPrime é só venda: imóveis de
   aluguel do banco de exemplos ficam de fora. Dados: imoveis-base.js (base única, ilustrativa). */
(()=>{
const D=(window.SELLPRIME_BASE||[]).filter(i=>i.fin==='venda'),$=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plural=(n,um,varios)=>n+' '+(n===1?um:varios);
const curto=n=>n>=1e6?'R$ '+(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})+' mi':'R$ '+Math.round(n/1e3)+' mil';

/* busca: sugestões de lugar e envio sem os campos vazios (o endereço da galeria fica limpo) */
const form=$('#busca');
if(form){
  const dl=$('#busca-lugares'),NOME=(window.SellPrimeMapa&&SellPrimeMapa.NOMEUF)||{};
  const LUGARES=[...new Set(D.flatMap(i=>[i.cidade,i.bairro+', '+i.cidade,NOME[i.uf]||i.uf]))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  /* Sugestões do campo "Onde" (03/12/2026, pedido do Iago): em vez da lista nativa do navegador (enorme e aberta ao
     lado), uma lista própria, igual à dos filtros de baixo: abre ABAIXO do campo, mostra umas 5 opções e o resto
     rola dentro dela. Filtra enquanto a pessoa digita; setas, Enter e Esc funcionam. Sem JavaScript fica o campo simples. */
  const onde=$('#busca-onde'),caixa=onde&&onde.closest('.ls');
  if(onde&&caixa){
    if(dl)dl.remove();onde.removeAttribute('list');
    const sem=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
    const ul=document.createElement('ul');ul.className='ls__lista';ul.id='busca-sugestoes';ul.hidden=true;ul.setAttribute('role','listbox');ul.setAttribute('aria-label','Sugestões de lugar');
    caixa.appendChild(ul);
    onde.setAttribute('role','combobox');onde.setAttribute('aria-autocomplete','list');onde.setAttribute('aria-controls',ul.id);onde.setAttribute('aria-expanded','false');
    let ativo=-1;
    const itens=()=>[...ul.children];
    const fechar=()=>{ul.hidden=true;ativo=-1;onde.setAttribute('aria-expanded','false');onde.removeAttribute('aria-activedescendant')};
    const marcar=k=>{const l=itens();if(!l.length)return;ativo=(k+l.length)%l.length;l.forEach((li,i)=>li.classList.toggle('is-ativo',i===ativo));l[ativo].scrollIntoView({block:'nearest'});onde.setAttribute('aria-activedescendant',l[ativo].id)};
    const abrir=()=>{const q=sem(onde.value),l=LUGARES.filter(v=>!q||sem(v).includes(q));
      if(!l.length||(l.length===1&&sem(l[0])===q)){fechar();return}
      ul.innerHTML=l.map((v,i)=>`<li role="option" id="busca-sug-${i}">${esc(v)}</li>`).join('');ul.scrollTop=0;ativo=-1;ul.hidden=false;onde.setAttribute('aria-expanded','true')};
    const escolher=li=>{onde.value=li.textContent;fechar()};
    onde.addEventListener('focus',abrir);onde.addEventListener('input',abrir);
    onde.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(ul.hidden)abrir();else marcar(ativo+(e.key==='ArrowDown'?1:-1))}
      else if(e.key==='Enter'&&!ul.hidden&&ativo>=0){e.preventDefault();escolher(itens()[ativo])}
      else if(e.key==='Escape'&&!ul.hidden){e.preventDefault();fechar()}});
    /* mousedown (antes do blur do campo): escolhe sem o campo perder o foco */
    ul.addEventListener('mousedown',e=>{e.preventDefault();const li=e.target.closest('li');if(li)escolher(li)});
    onde.addEventListener('blur',()=>setTimeout(fechar,120));
  }
  form.addEventListener('submit',()=>{[...form.elements].forEach(el=>{if(el.name&&!el.value.trim())el.disabled=true});setTimeout(()=>[...form.elements].forEach(el=>el.disabled=false),0)});
  addEventListener('pageshow',()=>[...form.elements].forEach(el=>el.disabled=false));
}

/* categorias: cada cartão mostra quantos imóveis tem (o clique é um link para a galeria já filtrada) */
document.querySelectorAll('.cat__btn').forEach(c=>{
  const n=D.filter(i=>(!c.dataset.catTipo||i.tipo===c.dataset.catTipo)&&(c.dataset.catExtra!=='piscina'||i.piscina)).length;
  const alvo=c.querySelector('[data-cat-conta]');if(alvo)alvo.textContent=plural(n,'imóvel','imóveis');
});

/* carrossel de duas fileiras (o mesmo desenho da vitrine do proprietário, vitrine-trilhas.css): a de cima anda para a
   esquerda e a de baixo para a direita, em loop; param com o mouse por cima ou com o foco do teclado.
   Clicar num imóvel abre a página dele (imovel.html), sem popup. */
const trilho=$('#home-fileiras');
if(trilho&&D.length){
  const VEL=[52,46]; /* px por segundo, como na página do proprietário */
  const cartao=i=>`<li class="vt__item" data-fotos="${i.fotos.map(f=>`assets/img/imoveis/${i.id}/${f}-thumb.webp?v=1`).join('|')}"><a class="vt__card" href="imovel.html?id=${encodeURIComponent(i.id)}" draggable="false" aria-label="${esc(i.titulo+', '+i.cidade)}. Ver imóvel">`
    +`<span class="vt__foto"><img src="assets/img/imoveis/${i.id}/${i.fotos[0]}-thumb.webp?v=1" alt="" width="800" height="600" decoding="async" loading="lazy" draggable="false"><span class="vt__tipo">${esc(i.tipo)}</span><span class="vt__preco">${curto(i.preco)}</span></span>`
    +`<span class="vt__cap"><b>${esc(i.titulo)}</b><i>${esc(i.cidade+' · '+i.bairro)}</i></span></a>`
    +`<button class="fav-btn" type="button" data-fav="${esc(i.id)}" aria-pressed="false" aria-label="Guardar nos favoritos"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5Z"/></svg></button></li>`; /* coração (etapa 5, favoritos.js) */
  const meio=Math.ceil(D.length/2);
  /* até 8 imóveis: cartões parados, cada um uma vez só, como na vitrine do proprietário (03/12/2026) */
  if(D.length<=8){trilho.classList.add('vt__fileiras--paradas');trilho.innerHTML='<li class="vt__fileira"><ul class="vt__faixa">'+D.map(cartao).join('')+'</ul></li>'}
  else [D.slice(0,meio),D.slice(meio)].forEach((lista,f)=>{
    const li=document.createElement('li');li.className='vt__fileira vt__fileira--'+(f?'dir':'esq');
    const faixa=document.createElement('ul');faixa.className='vt__faixa';
    let base=[];while(base.length<8)base=base.concat(lista);
    const html=base.map(cartao).join('');
    faixa.innerHTML=html+html.replace(/<a /g,'<a tabindex="-1" aria-hidden="true" ').replace(/<button /g,'<button tabindex="-1" aria-hidden="true" '); /* 2ª metade: cópia só visual, para o loop emendar */
    li.appendChild(faixa);trilho.appendChild(li);
  });
  const velocidade=()=>[...trilho.querySelectorAll('.vt__faixa')].forEach((u,f)=>u.style.setProperty('--dur',(u.scrollWidth/2/VEL[f]).toFixed(1)+'s'));
  requestAnimationFrame(velocidade);setTimeout(velocidade,600); /* o segundo é segurança, caso o primeiro rode antes do layout */
  let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(velocidade,200)});
}
})();
