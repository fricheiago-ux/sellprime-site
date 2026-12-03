/* Topo da página do proprietário: a foto vira o visor de uma câmera, depois o cartão da página do imóvel, e pousa numa
   espiral 3D de páginas. Estilos e explicação em hero-prop.css. Os imóveis são os ilustrativos do site.
   Para trocar a foto de abertura: DELE.f aqui e a url de .hp-voo .hp-pg__foto b no CSS (e o preload no <head>). */
(()=>{
const IMG='assets/img/imoveis/';
/* mesmos desenhos dos Destaques da página do imóvel (imovel.js) */
const ICO={
 jardim:'<path d="M12 21v-8"/><path d="M12 13c-4 0-6-3-6-7 4 0 6 3 6 7Z"/><path d="M12 15c3 0 5-2 5-5-3 0-5 2-5 5Z"/><path d="M5 21h14"/>',
 varanda:'<path d="M3 11h18M5 11v9M9 11v9M15 11v9M19 11v9M3 20h18"/><path d="M6 11V4h12v7"/>',
 churrasqueira:'<path d="M4 9h16a8 8 0 0 1-16 0Z"/><path d="M8 16l-2 5M16 16l2 5M9 5c0-1 1-1 1-2M14 5c0-1 1-1 1-2"/>',
 piscina:'<path d="M3 17c2 0 2 1.5 4.5 1.5S10 17 12 17s2 1.5 4.5 1.5S19 17 21 17"/><path d="M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0"/><path d="M8 9h8"/>',
 vista:'<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 academia:'<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
 terraco:'<path d="M3 20h18M5 20v-6h14v6"/><path d="M12 14V4M12 4c-3 0-6 2-7 4h14c-1-2-4-4-7-4Z"/>',
 elevador:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="m9 10 3-3 3 3M9 14l3 3 3-3"/>',
 lareira:'<path d="M3 4h18v3H3zM5 7v13h14V7"/><path d="M12 17c-2 0-3-1.2-3-2.7 0-2 3-3.3 3-5.3 1 1.6 3 3 3 5.3 0 1.5-1 2.7-3 2.7Z"/>'};
const pagina=(d,fotoHtml)=>'<div class="hp-pg__barra"><i></i><i></i><i></i><b>sellprime.com.br/imovel</b></div>'
 +(fotoHtml||'<div class="hp-pg__foto" style="background-image:url(&quot;'+IMG+d.f+'&quot;)"></div>')
 +'<div class="hp-pg__corpo"><span class="hp-pg__local">'+d.l+'</span><span class="hp-pg__nome">'+d.n+'</span>'
 +'<div class="hp-pg__linha"><span class="hp-pg__preco">'+d.p+'</span><span class="hp-pg__botao">Agendar visita</span></div>'
 +'<div class="hp-pg__ficha"><span>'+d.a+'</span><span>'+d.q+'</span><span>'+d.v+'</span></div>'
 +'<div class="hp-pg__dest">'+d.d.map(([n,k])=>'<span><svg viewBox="0 0 24 24">'+ICO[k]+'</svg>'+n+'</span>').join('')+'</div></div>';
const DELE={f:'casa-concreto-sp/sala.webp?v=1',l:'São Paulo · Jardim Europa',n:'Casa de concreto e madeira',p:'R$ 6.800.000',a:'420 m²',q:'4 quartos',v:'4 vagas',d:[['Jardim','jardim'],['Varanda','varanda'],['Churrasqueira','churrasqueira']]};
const T=(f,l,n,p,a,q,v,d)=>({f:f+'-thumb.webp?v=1',l,n,p,a,q,v,d});
const OUTROS=[
 T('predio-ipanema-rj/fachada','Rio de Janeiro · Ipanema','Frente ao mar em Ipanema','R$ 7.200.000','140 m²','3 quartos','2 vagas',[['Vista para o mar','vista'],['Varanda','varanda']]),
 T('cobertura-moema-sp/fachada','São Paulo · Moema','Cobertura duplex em Moema','R$ 9.800.000','380 m²','4 quartos','4 vagas',[['Terraço','terraco'],['Piscina','piscina'],['Academia','academia']]),
 T('torre-goiania-go/fachada','Goiânia · Setor Bueno','Torre no Setor Bueno','R$ 2.350.000','210 m²','3 quartos','3 vagas',[['Varanda gourmet','varanda'],['Piscina','piscina']]),
 T('casa-jardim-das-figueiras/foto-1','Campinas · Barão Geraldo','Casa Jardim das Figueiras','R$ 1.850.000','320 m²','4 quartos','4 vagas',[['Piscina','piscina'],['Jardim','jardim'],['Churrasqueira','churrasqueira']]),
 T('apto-savassi-mg/fachada','Belo Horizonte · Savassi','3 quartos na Savassi','R$ 750.000','85 m²','3 quartos','1 vaga',[['Elevador','elevador'],['Academia','academia']]),
 T('predio-pinheiros-sp/fachada','São Paulo · Pinheiros','Apartamento em Pinheiros','R$ 1.450.000','98 m²','2 quartos','2 vagas',[['Varanda','varanda'],['Academia','academia']]),
 T('cobertura-jurere/foto-1','Florianópolis · Jurerê','Cobertura Jurerê','R$ 4.200.000','260 m²','4 quartos','3 vagas',[['Terraço','terraco'],['Piscina','piscina']]),
 T('casa-alphaville/foto-1','Barueri · Alphaville','Casa Alphaville','R$ 3.600.000','450 m²','5 quartos','6 vagas',[['Piscina','piscina'],['Jardim','jardim']]),
 T('apto-barra-ba/fachada','Salvador · Barra','3 quartos na Barra','R$ 690.000','90 m²','3 quartos','1 vaga',[['Vista do mar','vista'],['Varanda','varanda']]),
 T('casa-serra-teresopolis/foto-1','Teresópolis · Granja Guarani','Casa da Serra','R$ 1.450.000','280 m²','4 quartos','3 vagas',[['Lareira','lareira'],['Jardim','jardim']]),
 T('apto-asa-sul-df/fachada','Brasília · Asa Sul','2 quartos na Asa Sul','R$ 890.000','82 m²','2 quartos','1 vaga',[['Elevador','elevador']])];
const SETA='<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>';
const TAGS={0:'<span class="hp-tag3 hp-tag3--pub" style="--t:0">Publicado'+SETA+'</span>',
 '-1':'<span class="hp-tag3 hp-tag3--vis" style="--t:1">Visita agendada'+SETA+'</span>',
 /* no cartão 2 posições à esquerda: a espiral traz os da esquerda para a frente, então ele chega depois do "Visita agendada" */
 '-2':'<span class="hp-tag3 hp-tag3--fav" style="--t:2"><svg viewBox="0 0 24 24"><path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5Z"/></svg>Favoritado</span>'};

const cena=document.getElementById('hp-cena');if(!cena)return;
const helice=document.getElementById('hp-helice'),vf=document.getElementById('hp-vf'),flash=document.getElementById('hp-flash');
/* espiral: 12 cartões em pouco mais de 2 voltas; o do proprietário é o de ângulo 0, no meio da altura */
const N=12,PASSO=65.45,IDELE=5; /* 65,45 graus: o cartão de cima e o de baixo nunca ficam alinhados (efeito de tijolo, como na referência) */let o=0;
helice.innerHTML=[...Array(N)].map((_,i)=>{const k=i-IDELE,dele=k===0,d=dele?DELE:OUTROS[o++];
 return '<div class="hp-c3'+(dele?' hp-c3--dele':'')+'" data-a="'+(k*PASSO)+'" style="--a:'+(k*PASSO)+';--n:'+(i-(N-1)/2)+';--i:'+Math.abs(k)+'">'
  +'<div class="hp-c3__f"><div class="hp-pg">'+pagina(d)+'</div><i class="hp-c3__sombra"></i></div>'
  +'<div class="hp-c3__v"><img src="assets/img/marca/logo-casa-cream.svg?v=1" width="60" height="58" loading="lazy" decoding="async" alt=""></div>'+(TAGS[k]||'')+'</div>'}).join('');
const cartoes=[...helice.children].map(el=>({el,a:Number(el.dataset.a),s:el.querySelector('.hp-c3__sombra')})),dele=helice.querySelector('.hp-c3--dele');
document.getElementById('hp-voo-aqui').outerHTML='<div class="hp-voo hp-pg" id="hp-voo" aria-hidden="true">'+pagina(DELE,'<div class="hp-pg__foto"><b></b></div>')+'</div>';
const voo=document.getElementById('hp-voo');

/* título: cada letra num <span>, para aparecer uma depois da outra (as palavras não quebram no meio) */
const titulo=document.getElementById('hero-titulo');let k=0;
const fatiar=no=>{[...no.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;
    if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(' '));return}
    const w=document.createElement('span');w.className='hp-pal';w.setAttribute('aria-hidden','true');
    [...p].forEach(ch=>{const s=document.createElement('span');s.className='hp-l';s.style.setProperty('--k',k++);s.textContent=ch;w.appendChild(s)});f.appendChild(w)});c.replaceWith(f)}
  else if(c.nodeType===1&&c.tagName!=='BR')fatiar(c)})};
fatiar(titulo);

let R={};
const por=(el,r)=>{el.style.left=r.l+'px';el.style.top=r.t+'px';el.style.width=r.w+'px';el.style.height=r.h+'px'};
function medir(){
  const W=cena.clientWidth,H=cena.clientHeight,cel=W<900,cy=H*parseFloat(getComputedStyle(cena).getPropertyValue('--cy'))/100;
  const vw=Math.min(W*(cel?.8:.44),H*.42*1.6),vh=vw/1.6;
  R.cheia={l:0,t:0,w:W,h:H};
  R.visor={l:(W-vw)/2,t:cy-vh/2,w:vw,h:vh};
  por(vf,R.visor);por(flash,R.visor);
  helice.style.transform='rotateY(0deg)';
  const c=cena.getBoundingClientRect(),v=dele.getBoundingClientRect();
  R.vaga={l:v.left-c.left,t:v.top-c.top,w:v.width,h:v.height};
  voo.style.setProperty('--raio-vaga',(12*v.width/dele.offsetWidth)+'px');
}

/* giro da espiral: entra rodando depressa e vai freando até a velocidade de cruzeiro; passa pelo ângulo 0 (cartão
   do proprietário de frente) exatamente quando a peça que viaja chega (POUSO). Depois segue girando devagar. */
const POUSO=5300,ENTRA=1700,ARCO=170,CRUZEIRO=5; /* ms, ms, graus, graus por segundo */
let t0=0,parado=false,visivel=true;
const angulo=t=>{const u=Math.min(1,Math.max(0,(t-ENTRA)/(POUSO-ENTRA)));return CRUZEIRO*(t-POUSO)/1000-ARCO*Math.pow(1-u,3)};
function quadro(agora){
  requestAnimationFrame(quadro);
  if(!visivel||document.hidden)return;
  const rot=parado?0:angulo(agora-t0);
  helice.style.transform='rotateY('+rot.toFixed(2)+'deg)';
  for(const c of cartoes){const cos=Math.cos((c.a+rot)*Math.PI/180);c.s.style.opacity=cos>0?((1-cos)*.72).toFixed(3):0} /* quanto mais de lado, mais escuro */
}
if('IntersectionObserver' in window)new IntersectionObserver(e=>visivel=e[0].isIntersecting).observe(cena);

const FASES=['is-0','is-2','is-3','is-4','is-5','is-6','is-7'];
let relogios=[];
const depois=(ms,f)=>relogios.push(setTimeout(f,ms));
function fim(){relogios.forEach(clearTimeout);relogios=[];cena.classList.add('sem-anim',...FASES);medir();por(voo,R.vaga);void cena.offsetWidth;cena.classList.remove('sem-anim')}
function tocar(){
  relogios.forEach(clearTimeout);relogios=[];
  cena.classList.add('sem-anim');cena.classList.remove(...FASES,'is-flash');medir();por(voo,R.cheia);void cena.offsetWidth;cena.classList.remove('sem-anim');
  const b=voo.querySelector('.hp-pg__foto b');b.style.animation='none';void b.offsetWidth;b.style.animation='';
  t0=performance.now();
  /* cada etapa começa ANTES de a anterior terminar */
  depois(120,()=>cena.classList.add('is-0'));                                   /* título, letra por letra, sobre a foto em tela cheia */
  depois(1500,()=>{cena.classList.add('is-2');por(voo,R.visor)});               /* a foto recua para o visor; a espiral entra girando atrás */
  depois(3450,()=>cena.classList.add('is-flash'));                              /* o clique */
  depois(3550,()=>{cena.classList.add('is-3');por(voo,R.vaga)});                /* a mesma peça vira o cartão enquanto voa para a espiral */
  depois(POUSO,()=>cena.classList.add('is-4'));                                 /* chegou: passa a girar com as outras */
  depois(POUSO+150,()=>cena.classList.add('is-5'));                             /* balões coloridos */
  depois(POUSO+1300,()=>cena.classList.add('is-6'));                            /* contato chegando, digitando... */
  depois(POUSO+2900,()=>cena.classList.add('is-7'));                            /* ...a mensagem, e o "Ver de novo" */
}
document.getElementById('hp-rever').addEventListener('click',tocar);
let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(()=>{fim();if(!parado)t0=performance.now()-POUSO},150)});
parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{parado?fim():tocar();requestAnimationFrame(quadro)});
})();
