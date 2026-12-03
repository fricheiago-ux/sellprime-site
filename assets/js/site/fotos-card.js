/* SETAS DE FOTOS NOS CARTÕES DE IMÓVEL (03/12/2026, pedido do Iago): em qualquer cartão de imóvel do site, passar o
   mouse mostra uma setinha de cada lado da foto, para ver as outras fotos sem abrir o imóvel.
   Como usar: o cartão (elemento com position:relative) recebe data-fotos="foto1|foto2|..." (endereços das miniaturas).
   Este arquivo acha esses cartões (inclusive os que são desenhados depois, por filtro), põe as duas setas e os
   pontinhos, e troca a foto no clique. As setas ficam POR CIMA do link do cartão: clicar nelas não abre o imóvel.
   Computador: as setas só aparecem com o mouse em cima. Celular (sem mouse): ficam sempre visíveis, menores.
   Estilos em header.css (.fc-seta, .fc-pontos), que todas as páginas carregam. */
(()=>{
const SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
const foto=c=>c.querySelector('.cartao__foto,.vt__foto,figure')||c.querySelector('img');
function medir(c){const f=foto(c);if(!f)return;const a=c.getBoundingClientRect(),b=f.getBoundingClientRect();
  c.style.setProperty('--fc-y',(b.top-a.top+b.height/2).toFixed(0)+'px');c.style.setProperty('--fc-b',(b.bottom-a.top).toFixed(0)+'px')}
function preparar(c){
  if(c.dataset.fcOk)return;c.dataset.fcOk='1';
  const lista=(c.dataset.fotos||'').split('|').filter(Boolean);if(lista.length<2)return;
  c.insertAdjacentHTML('beforeend','<button type="button" class="fc-seta fc-seta--esq" data-fc="-1" tabindex="-1" aria-hidden="true">'+SETA+'</button>'
   +'<button type="button" class="fc-seta fc-seta--dir" data-fc="1" tabindex="-1" aria-hidden="true">'+SETA+'</button>'
   +'<span class="fc-pontos" aria-hidden="true">'+lista.map((_,i)=>'<i'+(i?'':' class="is-on"')+'></i>').join('')+'</span>');
  medir(c);
}
const todos=()=>document.querySelectorAll('[data-fotos]:not([data-fc-ok])').forEach(preparar);
document.addEventListener('click',e=>{
  const b=e.target.closest('.fc-seta');if(!b)return;
  e.preventDefault();e.stopPropagation();
  const c=b.closest('[data-fotos]'),lista=c.dataset.fotos.split('|').filter(Boolean),img=(foto(c).matches('img')?foto(c):foto(c).querySelector('img'));
  const i=((+c.dataset.fcI||0)+ +b.dataset.fc+lista.length)%lista.length;c.dataset.fcI=i;
  img.src=lista[i];
  c.querySelectorAll('.fc-pontos i').forEach((p,k)=>p.classList.toggle('is-on',k===i));
  new Image().src=lista[(i+1)%lista.length]; /* já deixa a próxima carregada */
},true);
/* com o mouse em cima: confere a posição (a foto pode ter mudado de tamanho) e já carrega a 2ª foto */
document.addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('[data-fotos]');if(!c||c.dataset.fcVisto)return;c.dataset.fcVisto='1';
  preparar(c);medir(c);const l=c.dataset.fotos.split('|');if(l[1])new Image().src=l[1]});
let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(todos,120)}).observe(document.documentElement,{childList:true,subtree:true});
addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>document.querySelectorAll('[data-fc-ok]').forEach(medir),200)});
todos();
})();
