/* Régua do bairro (seção "Descubra quanto vale o seu imóvel", página do proprietário). Estilos em avaliacao.css.
   DADOS DE EXEMPLO: 36 imóveis parecidos inventados (apartamento de 3 quartos e 85 m² na Savassi). Quando a
   calculadora dos sócios existir, só esta lista (COMPARAVEIS) e o preço inicial passam a vir dela. */
(()=>{
const regua=document.getElementById('aval-regua');if(!regua)return;
const AREA=85,MIN=620000,MAX=900000,INICIAL=750000;
/* [preço, 1 = já vendido | 0 = à venda] */
const COMPARAVEIS=[[668,1],[684,1],[699,1],[712,1],[718,1],[725,1],[731,1],[738,1],[744,1],[749,1],[755,1],[759,1],[764,1],[768,1],[773,1],[779,1],[786,1],[792,1],[801,1],[812,1],[826,1],[845,1],
 [695,0],[709,0],[722,0],[735,0],[742,0],[752,0],[761,0],[770,0],[777,0],[789,0],[798,0],[815,0],[834,0],[868,0]].map(([p,v])=>[p*1000,v]);
const brl=n=>'R$ '+Math.round(n).toLocaleString('pt-BR');
const media=a=>a.reduce((s,x)=>s+x,0)/a.length;
const vendidos=COMPARAVEIS.filter(c=>c[1]).map(c=>c[0]),avenda=COMPARAVEIS.filter(c=>!c[1]).map(c=>c[0]);
const mV=media(vendidos),mA=media(avenda);
const x=p=>((p-MIN)/(MAX-MIN)*100).toFixed(2)+'%';
/* altura de cada tracinho: maior perto da média (onde há mais imóveis), com uma variação fixa para não ficar régua reta */
const alt=(p,i)=>Math.round(38+52*Math.exp(-Math.pow((p-mV)/70000,2))+((i*37)%17)-8);
const ordem=COMPARAVEIS.slice().sort((a,b)=>a[0]-b[0]);
regua.insertAdjacentHTML('afterbegin',ordem.map(([p,v],i)=>'<i class="aval__t'+(v?'':' aval__t--venda')+'" style="left:'+x(p)+';--h:'+Math.max(18,Math.min(100,alt(p,i)))+'%;--i:'+i+'"></i>').join('')
 +'<div class="aval__media" style="--x:'+x(mV)+'"><span>Média dos vendidos</span></div>');
const seu=document.getElementById('aval-seu'),range=document.getElementById('aval-preco'),leitura=document.getElementById('aval-leitura');
const set=(id,t)=>{const e=document.getElementById(id);if(e)e.innerHTML=t};
set('aval-mv',brl(mV)+'<small>'+brl(mV/AREA)+' por m²</small>');
set('aval-ma',brl(mA)+'<small>'+brl(mA/AREA)+' por m²</small>');
set('aval-n',COMPARAVEIS.length+'<small>'+vendidos.length+' vendidos, '+avenda.length+' à venda</small>');
set('aval-min',brl(MIN));set('aval-max',brl(MAX));
range.min=MIN;range.max=MAX;range.step=5000;range.value=INICIAL;
function ler(){
  const p=Number(range.value),d=(p-mV)/mV*100,a=Math.abs(d);
  seu.style.setProperty('--x',x(p));
  const frase=a<1?'<em>na média</em> dos imóveis já vendidos':'<em>'+a.toFixed(0)+'% '+(d<0?'abaixo':'acima')+'</em> da média dos já vendidos';
  leitura.innerHTML='A <b>'+brl(p)+'</b>, este imóvel fica '+frase+' na região.';
  range.setAttribute('aria-valuetext',brl(p));
}
range.addEventListener('input',ler);ler();
/* os tracinhos sobem quando a régua aparece na tela */
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){regua.classList.add('is-vista');io.disconnect()}},{threshold:.4});io.observe(regua)}
else regua.classList.add('is-vista');
})();
