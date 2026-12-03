/* SELETOR DE FAIXA COM HISTOGRAMA (02/12/2026, reunião de 23/11: metragem e preço "como o de preço do Airbnb").
   Uso: SellPrimeFaixa(elemento, {valores, nome, rotulo, arred, formata, unidade}). Monta, dentro do elemento:
   o rótulo e o valor escolhido, as barras (quantos imóveis há em cada trecho) e duas alças (mínimo e máximo).
   A escala é logarítmica (os valores vão de 520 mil a 8,9 milhões e de 38 a 1.200 m²: na escala comum, quase
   tudo ficaria espremido à esquerda). As alças são dois <input type="range"> de verdade: funcionam no teclado,
   no toque e no leitor de tela. Com form="..." no elemento, os inputs entram no formulário (e o "reset" os zera).
   get() devolve {min, max}, com null na ponta que não foi mexida. set(min, max) posiciona as alças por valor (ex.: vindo
   do endereço da página); enquanto a pessoa não mexer, get() devolve exatamente o que foi passado ao set(). */
(()=>{
const N=1000,BARRAS=24;
window.SellPrimeFaixa=(el,o)=>{
  const vs=o.valores.filter(v=>v>0),lo=Math.log(Math.min(...vs)),hi=Math.log(Math.max(...vs));
  const val=t=>o.arred(Math.exp(lo+(hi-lo)*t/N));
  const pos=v=>Math.round((Math.log(v)-lo)/(hi-lo)*N);
  const cont=Array(BARRAS).fill(0);vs.forEach(v=>cont[Math.min(BARRAS-1,Math.floor(pos(v)/N*BARRAS))]++);
  const maior=Math.max(...cont),form=el.dataset.form?` form="${el.dataset.form}"`:'';
  el.classList.add('fh');
  el.innerHTML=`<div class="fh__topo"><span class="fh__rot" id="${o.nome}-rot">${o.rotulo}</span><output class="fh__val" aria-live="polite"></output></div>
<div class="fh__barras" aria-hidden="true">${cont.map(c=>`<i style="height:${c?Math.max(12,c/maior*100):4}%"></i>`).join('')}</div>
<div class="fh__trilho"><span class="fh__sel"></span>
<input type="range" class="fh__in" name="${o.nome}-min" min="0" max="${N}" step="1" value="0"${form} aria-labelledby="${o.nome}-rot" aria-label="${o.rotulo}, mínimo">
<input type="range" class="fh__in" name="${o.nome}-max" min="0" max="${N}" step="1" value="${N}"${form} aria-label="${o.rotulo}, máximo"></div>
<div class="fh__pontas" aria-hidden="true"><span>${o.formata(val(0))}</span><span>${o.formata(val(N))}</span></div>`;
  const [a,b]=el.querySelectorAll('input'),sel=el.querySelector('.fh__sel'),out=el.querySelector('output'),bs=[...el.querySelectorAll('.fh__barras i')];
  const GAP=40;let exato=null;
  const pinta=()=>{
    const x=+a.value,y=+b.value;
    el.style.setProperty('--fh-a',x/N);el.style.setProperty('--fh-b',y/N);
    bs.forEach((i,k)=>i.classList.toggle('is-dentro',(k+.5)/BARRAS*N>=x&&(k+.5)/BARRAS*N<=y));
    const g=get();
    el.classList.toggle('is-ativa',g.min!=null||g.max!=null);
    out.textContent=g.min==null&&g.max==null?'Qualquer':g.min==null?'Até '+o.formata(g.max):g.max==null?'A partir de '+o.formata(g.min):o.formata(g.min)+' a '+o.formata(g.max);
    a.setAttribute('aria-valuetext',o.formata(val(x)));b.setAttribute('aria-valuetext',o.formata(val(y)));
  };
  const get=()=>exato||{min:+a.value>0?val(+a.value):null,max:+b.value<N?val(+b.value):null};
  const lim=t=>Math.max(0,Math.min(N,t));
  const set=(min,max)=>{a.value=min?lim(pos(min)):0;b.value=max?lim(pos(max)):N;
    if(+b.value<+a.value+GAP){if(+a.value+GAP<=N)b.value=+a.value+GAP;else a.value=+b.value-GAP}
    exato=min||max?{min:min||null,max:max||null}:null;pinta()};
  a.addEventListener('input',()=>{exato=null;if(+a.value>+b.value-GAP)a.value=+b.value-GAP;pinta()});
  b.addEventListener('input',()=>{exato=null;if(+b.value<+a.value+GAP)b.value=+a.value+GAP;pinta()});
  const f=a.form;if(f)f.addEventListener('reset',()=>setTimeout(()=>{exato=null;pinta()},0));
  pinta();
  return {get,set,pinta,texto:()=>out.textContent};
};
/* formatos usados no site */
window.SellPrimeFaixa.reais=v=>v>=1e6?'R$ '+(v/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':'R$ '+Math.round(v/1e3)+' mil';
window.SellPrimeFaixa.arredReais=v=>v<1e6?Math.round(v/1e4)*1e4:v<5e6?Math.round(v/5e4)*5e4:Math.round(v/1e5)*1e5;
window.SellPrimeFaixa.m2=v=>v.toLocaleString('pt-BR')+' m²';
window.SellPrimeFaixa.arredM2=v=>v<100?Math.round(v):v<500?Math.round(v/5)*5:Math.round(v/10)*10;
})();
