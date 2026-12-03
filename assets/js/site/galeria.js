/* GALERIA DE IMÓVEIS (imoveis.html, 02/12/2026). Lê os filtros do endereço da página (é assim que a busca da home, as
   categorias e os links chegam aqui), filtra a base, ordena, desenha os cartões e move o mapa. Qualquer mudança de
   filtro refaz a lista na hora e regrava o endereço (sem recarregar), para a busca poder ser copiada e enviada.
   Filtros no endereço: onde, tipo, pmin, pmax, quartos, vagas, suites, banheiros, amin, amax, m2min, m2max, andar, vista, item, cond (lista
   separada por vírgula; também aceita lazer=1 e piscina=1) e ordem (menor | maior | area).
   A SellPrime é só venda: imóveis de aluguel do banco de exemplos ficam de fora. Clicar num cartão abre a página do imóvel
   (sem popup, decisão da reunião de 23/11/2026). Dados ILUSTRATIVOS: imoveis-base.js.
   MODO VITRINE (03/12/2026): a vitrine da página do proprietário usa estes mesmos filtros (formulário com
   data-modo="vitrine"). Nesse modo não há grade, mapa nem endereço: o resultado é avisado pelo evento
   "sellprime:filtro" (e guardado em window.SELLPRIME_FILTRO), e vitrine.js redesenha as fileiras e a lista. */
(()=>{
const D=(window.SELLPRIME_BASE||[]).filter(i=>i.fin==='venda'),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const form=$('#filtros');if(!form)return;
const E=form.elements; /* inclui os campos de fora do <form> ligados por form="filtros" */
const VITRINE=form.dataset.modo==='vitrine';
const grade=$('#res-grade'),cont=$('#gal-cont'),chips=$('#gal-chips'),vazio=$('#res-vazio'),btLimpar=$('#gal-limpar');
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const brl=n=>'R$ '+Number(n).toLocaleString('pt-BR');
const plural=(n,um,varios)=>n+' '+(n===1?um:varios);
const reduzido=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NOMEUF=(window.SellPrimeMapa&&SellPrimeMapa.NOMEUF)||{};
const COND={lazer:'Área de lazer',piscina:'Piscina',academia:'Academia',churrasqueira:'Churrasqueira',elevador:'Elevador',playground:'Playground',portaria:'Portaria 24h',salao:'Salão de festas'};
const ANDAR={terreo:['Térreo ou casa',a=>a===0],baixo:['Do 1º ao 5º andar',a=>a>=1&&a<=5],alto:['Do 6º andar para cima',a=>a>=6]};

/* sugestões do campo "Onde" e seletores de faixa (as barras são calculadas dos próprios imóveis) */
$('#gal-lugares').innerHTML=[...new Set(D.flatMap(i=>[i.cidade,i.bairro+', '+i.cidade,NOMEUF[i.uf]||i.uf]))].sort((a,b)=>a.localeCompare(b,'pt-BR')).map(v=>`<option value="${esc(v)}">`).join('');
const F=window.SellPrimeFaixa;
const fPreco=F($('[data-faixa="preco"]'),{valores:D.map(i=>i.preco),nome:'preco',rotulo:'Valor do imóvel',arred:F.arredReais,formata:F.reais});
const fArea=F($('[data-faixa="area"]'),{valores:D.map(i=>i.area),nome:'area',rotulo:'Metragem',arred:F.arredM2,formata:F.m2});
const faixaTxt=(g,fm)=>g.min==null?'Até '+fm(g.max):g.max==null?'A partir de '+fm(g.min):fm(g.min)+' a '+fm(g.max);
const marcados=()=>[...E.cond].filter(c=>c.checked).map(c=>c.value);
/* FILTROS NOVOS (03/12/2026, pedido do Iago): preço por m², vista e itens do imóvel. Os itens vêm da lista de cada
   imóvel (SELLPRIME_ITENS, a mesma dos "Destaques" da página do imóvel); alguns nomes juntam itens parecidos. */
const fPm2=F($('[data-faixa="pm2"]'),{valores:D.map(i=>i.preco/i.area),nome:'pm2',rotulo:'Preço por m²',arred:v=>v<1000?Math.round(v/50)*50:Math.round(v/100)*100,formata:v=>'R$ '+Math.round(v).toLocaleString('pt-BR')});
const ITEM={varanda:['Varanda',['varanda','gourmet','terraco']],churrasqueira:['Churrasqueira',['churrasqueira']],piscina_priv:['Piscina privativa',['piscina_priv']],jardim:['Jardim ou quintal',['jardim','quintal']],closet:['Closet',['closet']],lavabo:['Lavabo',['lavabo']],ar:['Ar-condicionado',['ar']],armarios:['Armários embutidos',['armarios','marcenaria']],cozinha_int:['Cozinha integrada',['cozinha_int']],escritorio:['Escritório',['escritorio']]};
const VISTA={sim:['Com vista',v=>!!v],mar:['Vista para o mar',v=>/\bmar\b/i.test(v||'')]};
const itensDe=i=>((window.SELLPRIME_ITENS||{})[i.id]||{}).im||[];
/* o campo se chama "itens" (e não "item") porque form.elements.item já é uma função do navegador */
const itensMarcados=()=>[...E.itens].filter(c=>c.checked).map(c=>c.value);

/* ---------- ler os filtros do endereço (na vitrine, não: lá o endereço é o da página do proprietário) ---------- */
if(!VITRINE){const q=new URLSearchParams(location.search),n=k=>+q.get(k)||0;
  E.onde.value=q.get('onde')||'';
  ['tipo','quartos','vagas','suites','banheiros','andar','vista'].forEach(k=>{const v=q.get(k)||'';if(v&&[...E[k]].some(r=>r.value===v))E[k].value=v});
  if(q.get('ordem'))E.ordem.value=q.get('ordem');
  const c=(q.get('cond')||'').split(',').filter(Boolean);if(q.get('lazer'))c.push('lazer');if(q.get('piscina'))c.push('piscina');
  [...E.cond].forEach(b=>b.checked=c.includes(b.value));
  if(n('pmin')||n('pmax'))fPreco.set(n('pmin'),n('pmax'));
  if(n('amin')||n('amax'))fArea.set(n('amin'),n('amax'));
  if(n('m2min')||n('m2max'))fPm2.set(n('m2min'),n('m2max'));
  const it=(q.get('item')||'').split(',').filter(Boolean);[...E.itens].forEach(b=>b.checked=it.includes(b.value));
  if(E.ordem.closest('.ls')&&E.ordem.closest('.ls')._ls)E.ordem.closest('.ls')._ls.sync();
}

/* ---------- cartão ---------- */
const cartao=(i,n)=>`<article class="cartao" style="--i:${Math.min(n,8)}" data-fotos="${i.fotos.map(f=>`assets/img/imoveis/${i.id}/${f}-thumb.webp?v=1`).join('|')}">
<a class="cartao__abrir" href="imovel.html?id=${encodeURIComponent(i.id)}" aria-label="Ver imóvel: ${esc(i.titulo)}"></a>
<button class="fav-btn" type="button" data-fav="${esc(i.id)}" aria-pressed="false" aria-label="Guardar nos favoritos"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5Z"/></svg></button>
<div class="cartao__foto"><img src="assets/img/imoveis/${i.id}/${i.fotos[0]}-thumb.webp?v=1" alt="${esc(i.titulo)}, ${esc(i.bairro)}, ${esc(i.cidade)}" width="800" height="600" loading="lazy" decoding="async"><span class="cartao__selo">${esc(i.tipo)}</span></div>
<div class="cartao__corpo"><p class="cartao__preco">${brl(i.preco)}</p><h2 class="cartao__titulo">${esc(i.titulo)}</h2><p class="cartao__local">${esc(i.bairro)}, ${esc(i.cidade)} (${i.uf})</p>
<ul class="cartao__ficha"><li>${i.area.toLocaleString('pt-BR')} m²</li>${i.tipo==='Terreno'?'':`<li>${plural(i.quartos,'quarto','quartos')}</li><li>${i.vagas?plural(i.vagas,'vaga','vagas'):'Sem vaga'}</li>`}</ul></div></article>`;

/* ---------- mapa (mapa-busca.js): criado na primeira vez ---------- */
let mapa=null,gLista=[],gBairro='';
/* "Ver no Maps" (03/12/2026): o mapa do Google no lugar do mapa do site, centrado no que a busca achou
   (um bairro, uma cidade, um estado ou o Brasil inteiro). Só carrega quando a pessoa pede. */
const gArea=()=>{const l=gLista;if(!l.length)return['Brasil',4];
  const um=k=>l.every(i=>i[k]===l[0][k]);
  if(gBairro&&um('cidade'))return[gBairro+', '+l[0].cidade+', '+l[0].uf,14];
  if(um('cidade')&&um('uf'))return[l[0].cidade+', '+l[0].uf,12];
  if(um('uf'))return[(NOMEUF[l[0].uf]||l[0].uf)+', Brasil',7];
  return['Brasil',4]};
const gCaixa=$('#res-gmaps'),gBt=$('#res-gmaps-bt'),lado=$('#res-lado'),btMostrar=$('#res-mostrar');
const gAtualiza=()=>{if(!gCaixa||gCaixa.hidden)return;const[q,z]=gArea();
  const src='https://maps.google.com/maps?q='+encodeURIComponent(q)+'&z='+z+'&output=embed';
  let f=gCaixa.querySelector('iframe');
  if(!f){f=document.createElement('iframe');f.title='Mapa do Google';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';gCaixa.appendChild(f)}
  if(f.getAttribute('src')!==src)f.src=src};
if(gBt&&gCaixa)gBt.addEventListener('click',()=>{const google=gBt.getAttribute('aria-pressed')!=='true';
  gBt.setAttribute('aria-pressed',google);gBt.querySelector('span').textContent=google?'Mapa do site':'Ver no Maps';
  gCaixa.hidden=!google;$('#res-mapa').hidden=google;gAtualiza()});
const mapaVisivel=v=>{lado.hidden=!v;btMostrar.hidden=v;lado.closest('.res__grid').classList.toggle('is-sem-mapa',!v)};
if(lado&&btMostrar){$('#res-fechar').addEventListener('click',()=>{mapaVisivel(false);btMostrar.focus()});
  btMostrar.addEventListener('click',()=>{mapaVisivel(true);$('#res-fechar').focus()})}
const mostrarMapa=async(lista,bairro)=>{
  gLista=lista;gBairro=bairro;gAtualiza();
  if(!window.SellPrimeMapa)return;
  const g={};lista.forEach(i=>{const k=i.cidade+'|'+i.uf;g[k]=g[k]||{cidade:i.cidade,uf:i.uf,n:0};g[k].n++});
  try{if(!mapa)mapa=await SellPrimeMapa.criar($('#res-mapa'));
    mapa.mostrar({cidades:Object.values(g),bairro,rotulo:bairro&&lista.length?bairro+', '+lista[0].cidade+' · '+plural(lista.length,'imóvel','imóveis'):''})}
  catch(err){$('#res-mapa').hidden=true}
};

/* ---------- filtrar, ordenar e desenhar ---------- */
let ultMapa='';
const buscar=()=>{
  const p=fPreco.get(),m=fArea.get(),cond=marcados(),u=fPm2.get(),itens=itensMarcados(),vista=E.vista.value;
  const f={onde:norm(E.onde.value),tipo:E.tipo.value,quartos:+E.quartos.value||0,vagas:+E.vagas.value||0,suites:+E.suites.value||0,banheiros:+E.banheiros.value||0,andar:E.andar.value,ordem:E.ordem.value};
  const palavras=f.onde.split(/[\s,]+/).filter(Boolean);
  const lista=D.filter(i=>{
    const alvo=norm([i.bairro,i.cidade,i.uf,NOMEUF[i.uf]||'',i.titulo].join(' '));
    return palavras.every(w=>alvo.includes(w))&&(!f.tipo||i.tipo===f.tipo)&&i.quartos>=f.quartos&&i.vagas>=f.vagas&&(i.suites||0)>=f.suites&&(i.banheiros||0)>=f.banheiros
      &&(p.min==null||i.preco>=p.min)&&(p.max==null||i.preco<=p.max)&&(m.min==null||i.area>=m.min)&&(m.max==null||i.area<=m.max)
      &&(!f.andar||(i.andar!=null&&ANDAR[f.andar][1](i.andar)))
      &&cond.every(c=>c==='lazer'?i.lazer:c==='piscina'?i.piscina:(i.cond||[]).includes(c))
      &&(u.min==null||i.preco/i.area>=u.min)&&(u.max==null||i.preco/i.area<=u.max)
      &&(!vista||VISTA[vista][1](i.vista))
      &&itens.every(k=>ITEM[k][1].some(x=>itensDe(i).includes(x)));
  });
  if(f.ordem==='menor')lista.sort((a,b)=>a.preco-b.preco);
  else if(f.ordem==='maior')lista.sort((a,b)=>b.preco-a.preco);
  else if(f.ordem==='area')lista.sort((a,b)=>b.area-a.area);

  /* rótulos dos botões de filtro rápido e contagem do "Mais filtros" */
  const rot={valor:p.min!=null||p.max!=null?faixaTxt(p,F.reais):'',tipo:f.tipo,quartos:f.quartos?f.quartos+'+ quartos':'',vagas:f.vagas?f.vagas+'+ vagas':''};
  $$('[data-fp]').forEach(el=>{const t=rot[el.dataset.fp],s=el.querySelector('[data-fp-rot]');s.textContent=t||s.dataset.padrao;el.classList.toggle('is-ativo',!!t)});
  const extras=(f.suites?1:0)+(f.banheiros?1:0)+(m.min!=null||m.max!=null?1:0)+(f.andar?1:0)+cond.length+(u.min!=null||u.max!=null?1:0)+(vista?1:0)+itens.length;
  const badge=$('#gal-mais-conta');badge.hidden=!extras;badge.textContent=extras;

  /* filtros aplicados */
  const c=[];
  if(E.onde.value.trim())c.push(E.onde.value.trim());
  if(rot.tipo)c.push(rot.tipo);if(rot.valor)c.push(rot.valor);if(rot.quartos)c.push(rot.quartos);if(rot.vagas)c.push(rot.vagas);
  if(f.suites)c.push(f.suites+'+ suítes');if(f.banheiros)c.push(f.banheiros+'+ banheiros');
  if(m.min!=null||m.max!=null)c.push(faixaTxt(m,F.m2));
  if(f.andar)c.push(ANDAR[f.andar][0]);
  if(u.min!=null||u.max!=null)c.push(faixaTxt(u,v=>'R$ '+Math.round(v).toLocaleString('pt-BR'))+' por m²');
  if(vista)c.push(VISTA[vista][0]);
  itens.forEach(k=>c.push(ITEM[k][0]));
  cond.forEach(k=>c.push(COND[k]));
  chips.innerHTML=c.map(t=>`<li class="chip">${esc(t)}</li>`).join('');
  btLimpar.hidden=!c.length;
  cont.textContent=lista.length?plural(lista.length,'imóvel à venda','imóveis à venda'):'Nenhum imóvel encontrado';
  document.querySelectorAll('[data-fp-ok],#gav-ok').forEach(b=>b.textContent=lista.length?'Ver '+plural(lista.length,'imóvel','imóveis'):'Nenhum imóvel');
  if(VITRINE){window.SELLPRIME_FILTRO=lista.map(i=>i.id);window.dispatchEvent(new CustomEvent('sellprime:filtro',{detail:{ids:window.SELLPRIME_FILTRO}}));return}
  vazio.hidden=lista.length>0;
  grade.classList.remove('grade--entra');grade.innerHTML=lista.map(cartao).join('');void grade.offsetWidth;grade.classList.add('grade--entra');if(window.SellPrimeFav)SellPrimeFav.pintar(); /* corações dos cartões novos (favoritos.js) */

  /* mapa: só se move quando muda o conjunto de cidades ou o bairro (ordenar não mexe no mapa) */
  const b=lista.length&&lista.every(i=>i.bairro===lista[0].bairro)&&f.onde&&norm(lista[0].bairro).split(' ').every(w=>f.onde.includes(w))?lista[0].bairro:'';
  const chave=lista.map(i=>i.id).sort().join()+'|'+b;
  if(chave!==ultMapa){ultMapa=chave;mostrarMapa(lista,b)}

  /* endereço da página */
  const q=new URLSearchParams();
  if(E.onde.value.trim())q.set('onde',E.onde.value.trim());
  ['tipo','quartos','vagas','suites','banheiros','andar','vista','ordem'].forEach(k=>{if(E[k].value)q.set(k,E[k].value)});
  if(p.min!=null)q.set('pmin',p.min);if(p.max!=null)q.set('pmax',p.max);
  if(m.min!=null)q.set('amin',m.min);if(m.max!=null)q.set('amax',m.max);
  if(cond.length)q.set('cond',cond.join(','));
  if(u.min!=null)q.set('m2min',u.min);if(u.max!=null)q.set('m2max',u.max);
  if(itens.length)q.set('item',itens.join(','));
  const s=q.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:''));
};
form.addEventListener('submit',e=>{e.preventDefault();E.onde.blur();buscar()});
document.addEventListener('change',e=>{if(e.target.form===form)buscar()});
E.onde.addEventListener('search',buscar); /* o "x" do campo de busca */
const limparTudo=()=>{form.reset();setTimeout(buscar,0)};
btLimpar.addEventListener('click',limparTudo);if($('#res-vazio-limpar'))$('#res-vazio-limpar').addEventListener('click',limparTudo);

/* ---------- cartões dos filtros rápidos ---------- */
const fundo=$('#gal-fundo');
let aberto=null;
const fecharFp=()=>{if(!aberto)return;aberto.querySelector('.fp__painel').hidden=true;aberto.querySelector('.fp__btn').setAttribute('aria-expanded','false');aberto=null;if(!gavAberta()){fundo.hidden=true;document.body.style.overflow=''}};
const abrirFp=el=>{fecharFp();el.querySelector('.fp__painel').hidden=false;el.querySelector('.fp__btn').setAttribute('aria-expanded','true');aberto=el;
  fundo.classList.remove('is-gaveta');fundo.hidden=false;if(innerWidth<900)document.body.style.overflow='hidden'};
$$('[data-fp]').forEach(el=>{
  el.querySelector('.fp__btn').addEventListener('click',()=>aberto===el?fecharFp():abrirFp(el));
  el.querySelector('[data-fp-ok]').addEventListener('click',fecharFp);
  el.querySelector('[data-fp-limpar]').addEventListener('click',()=>{
    el.querySelectorAll('input[type="radio"]').forEach(r=>r.checked=r.value==='');
    if(el.dataset.fp==='valor')fPreco.set(0,0);
    buscar()});
});
document.addEventListener('click',e=>{if(aberto&&!aberto.contains(e.target))fecharFp()});

/* ---------- gaveta "Mais filtros" ---------- */
const gav=$('#gaveta'),btMais=$('#gal-mais');
const gavAberta=()=>!gav.hidden;
const fecharGav=()=>{if(gav.hidden)return;gav.hidden=true;btMais.setAttribute('aria-expanded','false');fundo.hidden=true;fundo.classList.remove('is-gaveta');document.body.style.overflow='';btMais.focus({preventScroll:true})};
const abrirGav=()=>{fecharFp();gav.hidden=false;btMais.setAttribute('aria-expanded','true');fundo.classList.add('is-gaveta');fundo.hidden=false;document.body.style.overflow='hidden';$('#gav-fechar').focus({preventScroll:true})};
btMais.addEventListener('click',e=>{e.stopPropagation();gav.hidden?abrirGav():fecharGav()});
$('#gav-fechar').addEventListener('click',fecharGav);$('#gav-ok').addEventListener('click',fecharGav);
fundo.addEventListener('click',()=>{fecharFp();fecharGav()});
$('#gav-limpar').addEventListener('click',()=>{
  gav.querySelectorAll('input[type="radio"]').forEach(r=>r.checked=r.value==='');
  gav.querySelectorAll('input[type="checkbox"]').forEach(c=>c.checked=false);
  fArea.set(0,0);fPm2.set(0,0);buscar()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(aberto){const b=aberto.querySelector('.fp__btn');fecharFp();b.focus({preventScroll:true})}else fecharGav()});
/* foco preso dentro da gaveta enquanto ela está aberta */
gav.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...gav.querySelectorAll('button,input,select')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;
  if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}});
matchMedia('(min-width:900px)').addEventListener('change',()=>{fecharFp()});

/* a altura real da barra de filtros vai para o CSS (o mapa fica parado logo abaixo dela) */
const barra=$('.gal__barra');
if(window.ResizeObserver&&$('.gal'))new ResizeObserver(()=>$('.gal').style.setProperty('--barra-h',barra.offsetHeight+'px')).observe(barra);

/* vindo do atalho "Mais filtros" da home (mais=1): a gaveta já abre. Lido ANTES de buscar(), que reescreve o endereço
   (o parâmetro não fica nele, para um link copiado não abrir a gaveta de quem recebe). */
const abrirMais=!VITRINE&&new URLSearchParams(location.search).get('mais')==='1';
buscar();
if(abrirMais)abrirGav();
})();
