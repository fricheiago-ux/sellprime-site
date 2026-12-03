/* LISTA SUSPENSA COMPACTA (02/12/2026, pedido do Iago no modelo de busca do QuintoAndar): troca o <select> nativo
   (que no computador abre a lista inteira por cima da tela) por um campo com ícone, rótulo e valor, que abre uma
   lista curta, com rolagem dentro dela (altura máxima em lista.css). O <select> de verdade continua no formulário,
   escondido: é ele que guarda e envia o valor, e sem JavaScript ele aparece normalmente.
   HTML: <div class="ls" data-ls><svg class="ls__ico">…</svg><span class="ls__rot">Rótulo</span><select>…</select></div>
   Teclado: Enter/espaço/setas abrem; setas andam; Enter escolhe; Esc fecha. Clique fora fecha.
   Se não couber embaixo (até o fim do elemento marcado com data-ls-limite, ou da janela), abre para cima. */
(()=>{
let n=0,aberta=null;
const fechar=()=>{if(!aberta)return;aberta.lista.hidden=true;aberta.btn.setAttribute('aria-expanded','false');aberta.el.classList.remove('is-aberta','ls--cima');aberta=null};
function montar(el){
  const sel=el.querySelector('select'),rot=el.querySelector('.ls__rot'),ico=el.querySelector('.ls__ico');
  if(!sel||el._ls)return;
  const id='ls-'+(++n);
  const btn=document.createElement('button');btn.type='button';btn.className='ls__btn';
  btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id);
  const txt=document.createElement('span');txt.className='ls__txt';
  const val=document.createElement('span');val.className='ls__val';
  if(ico)btn.appendChild(ico);
  if(rot){rot.id=id+'-rot';txt.appendChild(rot)}
  txt.appendChild(val);btn.appendChild(txt);
  btn.insertAdjacentHTML('beforeend','<svg class="ls__seta" viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1.5 5 5 5-5"/></svg>');
  const lista=document.createElement('ul');lista.className='ls__lista';lista.id=id;lista.hidden=true;lista.tabIndex=-1;
  lista.setAttribute('role','listbox');if(rot)lista.setAttribute('aria-labelledby',rot.id);
  [...sel.options].forEach((o,k)=>{const li=document.createElement('li');li.setAttribute('role','option');li.id=id+'-'+k;li.dataset.k=k;li.textContent=o.textContent;lista.appendChild(li)});
  el.insertBefore(btn,sel);el.insertBefore(lista,sel);
  sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');el.classList.add('is-pronta');
  const itens=[...lista.children];let ativo=0;
  const sync=()=>{const k=Math.max(0,sel.selectedIndex);val.textContent=sel.options[k]?sel.options[k].textContent:'';el.classList.toggle('is-vazia',!sel.value);
    itens.forEach((li,i)=>li.setAttribute('aria-selected',String(i===k)));btn.setAttribute('aria-label',(rot?rot.textContent+': ':'')+val.textContent)};
  const marca=k=>{ativo=Math.max(0,Math.min(itens.length-1,k));itens.forEach((li,i)=>li.classList.toggle('is-ativo',i===ativo));
    lista.setAttribute('aria-activedescendant',itens[ativo].id);itens[ativo].scrollIntoView({block:'nearest'})};
  const abrir=()=>{fechar();lista.hidden=false;btn.setAttribute('aria-expanded','true');el.classList.add('is-aberta');aberta={el,btn,lista};
    const r=btn.getBoundingClientRect(),lim=el.closest('[data-ls-limite]'),fim=Math.min(innerHeight,lim?lim.getBoundingClientRect().bottom:innerHeight);
    el.classList.toggle('ls--cima',fim-r.bottom<lista.offsetHeight+8&&r.top>fim-r.bottom);
    marca(Math.max(0,sel.selectedIndex));lista.focus({preventScroll:true})};
  const escolhe=k=>{sel.selectedIndex=k;sync();fechar();btn.focus({preventScroll:true});sel.dispatchEvent(new Event('change',{bubbles:true}))};
  btn.addEventListener('click',()=>lista.hidden?abrir():fechar());
  btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();abrir()}});
  lista.addEventListener('click',e=>{const li=e.target.closest('li');if(li)escolhe(+li.dataset.k)});
  lista.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();marca(ativo+1)}
    else if(e.key==='ArrowUp'){e.preventDefault();marca(ativo-1)}
    else if(e.key==='Home'){e.preventDefault();marca(0)}
    else if(e.key==='End'){e.preventDefault();marca(itens.length-1)}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();escolhe(ativo)}
    else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fechar();btn.focus({preventScroll:true})}
    else if(e.key==='Tab')fechar();
  });
  sel.addEventListener('change',sync);
  if(sel.form)sel.form.addEventListener('reset',()=>setTimeout(sync,0));
  el._ls={sync};sync();
}
document.addEventListener('click',e=>{if(aberta&&!aberta.el.contains(e.target))fechar()});
addEventListener('resize',fechar);
window.SellPrimeLista={montar,todas:(raiz=document)=>raiz.querySelectorAll('[data-ls]').forEach(montar)};
window.SellPrimeLista.todas();
})();
