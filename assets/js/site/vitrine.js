/* Vitrine de imóveis (página do proprietário). Dados ILUSTRATIVOS em imoveis-data.js.
   - filtros: os mesmos da página de imóveis (galeria.js em modo vitrine); a lista filtrada chega pelo evento "sellprime:filtro";
   - modo "Destaques": duas fileiras de cartões que passam sozinhas em sentidos opostos (param com o mouse por cima);
   - modo "Lista": índice tipográfico com pré-visualização da foto;
   - clicar num cartão (ou numa linha da lista) abre a página do imóvel (imovel.html), sem popup,
     que nasce da posição do cartão. Dados: base única (imoveis-base.js, lida por imoveis-data.js). */
(()=>{
const DADOS=window.SELLPRIME_IMOVEIS||[];
const trilho=document.getElementById('vit-trilho');if(!DADOS.length||!trilho)return;
const $=id=>document.getElementById(id);
const palco=$('vit-palco'),lista=$('vit-lista'),listaw=$('vit-listaw'),prev=$('vit-prev'),pos=$('vit-pos'),vazio=$('vit-vazio'),rodape=$('vit-rodape');
const reduzir=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const curto=n=>n>=1e6?'R$ '+(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})+' mi':'R$ '+Math.round(n/1e3)+' mil';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const estado={modo:'destaques'};
let vis=[],ultimoFoco=null;

/* ---------- filtros (03/12/2026): são os MESMOS da página de imóveis, com o mesmo código (galeria.js em modo
   vitrine). galeria.js avisa a lista filtrada, já na ordem escolhida, pelo evento "sellprime:filtro" (ids).
   Se galeria.js ainda não rodou, a vitrine começa com todos os imóveis. ---------- */
let ids=window.SELLPRIME_FILTRO||null,chave='';
const filtrar=()=>ids?ids.map(id=>DADOS.find(d=>d.id===id)).filter(Boolean):DADOS.slice();
window.addEventListener('sellprime:filtro',e=>{ids=e.detail.ids;aplicar()});
$('vit-limpar2').addEventListener('click',()=>{const b=document.getElementById('gal-limpar');if(b)b.click()});

/* ---------- montagem ---------- */
const num=n=>String(n).padStart(2,'0');
function aplicar(){
  vis=filtrar();
  const nova=vis.map(d=>d.id).join();if(nova===chave&&trilho.children.length)return;chave=nova; /* mesma lista: não refaz as fileiras */
  const vz=!vis.length;vazio.hidden=!vz;palco.hidden=vz||estado.modo!=='destaques';listaw.hidden=vz||estado.modo!=='lista';rodape.hidden=false;
  fileiras(vis);
  lista.innerHTML=vis.map((d,k)=>'<li><button type="button" class="vlinha" data-k="'+k+'"><span class="vlinha__n">'+num(k+1)+'</span><span class="vlinha__nome">'+esc(d.nome)+'</span><span class="vlinha__preco">'+curto(d.preco)+'</span><span class="vlinha__local">'+esc(d.cidade+' · '+d.bairro+' · '+d.tipo)+'</span></button></li>').join('');
  if(vis.length)prev.innerHTML='<img src="'+esc(vis[0].imgs[0])+'" alt="" width="1200" height="900">';
}
/* ---------- destaques: duas fileiras que passam sozinhas, uma para cada lado (molde da seção de depoimentos da
   referência Spectra, pedido do Iago em 22/11/2026). Cada fileira repete os imóveis até cobrir duas telas e anda
   em loop (CSS em vitrine-trilhas.css, velocidade constante calculada aqui). Para com o mouse por cima ou com o
   foco do teclado; no toque, tocar no cartão abre a página do imóvel. ---------- */
const VEL=[52,46];/* px por segundo: a de cima um pouco mais rápida, como na referência (40 s e 45 s) */
function cartao(d,k){return '<li class="vt__item" data-fotos="'+esc((d.thumbs||d.imgs).join('|'))+'"><button type="button" class="vt__card" data-k="'+k+'" aria-label="'+esc(d.nome+', '+d.cidade+'. Ver imóvel')+'">'
  +'<span class="vt__foto"><img src="'+esc((d.thumbs||d.imgs)[0])+'" alt="" width="800" height="600" decoding="async" loading="lazy" draggable="false"><span class="vt__tipo">'+esc(d.tipo)+'</span><span class="vt__preco">'+curto(d.preco)+'</span></span>'
  +'<span class="vt__cap"><b>'+esc(d.nome)+'</b><i>'+esc(d.cidade+' · '+d.bairro)+'</i></span></button></li>'}
const POUCOS=8; /* até 8 imóveis: cartões parados, cada um uma vez só (antes repetiam em laço; checkup de 03/12/2026) */
function fileiras(lista){
  trilho.innerHTML='';trilho.classList.toggle('vt__fileiras--paradas',lista.length<=POUCOS);if(!lista.length)return;
  const idx=lista.map((d,k)=>k);
  if(lista.length<=POUCOS){trilho.innerHTML='<li class="vt__fileira"><ul class="vt__faixa">'+idx.map(k=>cartao(lista[k],k)).join('')+'</ul></li>';return}
  /* mais de 8: metade em cada fileira (nenhum imóvel aparece nas duas), andando em laço */
  const meio=Math.ceil(idx.length/2);
  [idx.slice(0,meio),idx.slice(meio)].forEach((ordem,f)=>{
    const li=document.createElement('li');li.className='vt__fileira vt__fileira--'+(f?'dir':'esq');
    const faixa=document.createElement('ul');faixa.className='vt__faixa';
    let base=[];while(base.length<Math.max(8,ordem.length))base=base.concat(ordem);
    const html=base.map(k=>cartao(lista[k],k)).join('');
    faixa.innerHTML=html+html.replace(/<button /g,'<button tabindex="-1" aria-hidden="true" ');/* 2ª metade: cópia só visual, para o loop emendar */
    li.appendChild(faixa);trilho.appendChild(li);
  });
  requestAnimationFrame(velocidade);
}
function velocidade(){[...trilho.querySelectorAll('.vt__faixa')].forEach((u,f)=>{const meia=u.scrollWidth/2;u.style.setProperty('--dur',(meia/VEL[f]).toFixed(1)+'s')})}
addEventListener('resize',()=>{clearTimeout(velocidade.t);velocidade.t=setTimeout(velocidade,200)});
let ultimaOrigem=null;
trilho.addEventListener('click',e=>{const b=e.target.closest('.vt__card');if(!b)return;ultimaOrigem=b.querySelector('.vt__foto');abrir(+b.dataset.k,ultimaOrigem)});

/* ---------- modos: destaques / lista ---------- */
document.querySelectorAll('.vit__modos button').forEach(b=>b.addEventListener('click',()=>{
  estado.modo=b.dataset.modo;document.querySelectorAll('.vit__modos button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  palco.hidden=!vis.length||estado.modo!=='destaques';listaw.hidden=!vis.length||estado.modo!=='lista';
  if(estado.modo==='destaques')velocidade();
}));
function previa(k){const d=vis[k];if(!d)return;const im=prev.querySelector('img');if(im&&im.getAttribute('src')!==d.imgs[0]){im.style.opacity=0;setTimeout(()=>{im.src=d.imgs[0];im.style.opacity=1},120)}}
lista.addEventListener('mouseover',e=>{const b=e.target.closest('.vlinha');if(b)previa(+b.dataset.k)});
lista.addEventListener('focusin',e=>{const b=e.target.closest('.vlinha');if(b)previa(+b.dataset.k)});
lista.addEventListener('click',e=>{const b=e.target.closest('.vlinha');if(b)abrir(+b.dataset.k,b)});

/* ---------- clique num imóvel: abre a página dele (sem popup, decisão da reunião de 23/11/2026) ---------- */
function abrir(k){
  const d=vis[k];if(d)location.href='imovel.html?id='+encodeURIComponent(d.id);
}

aplicar();
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(velocidade);
})();
