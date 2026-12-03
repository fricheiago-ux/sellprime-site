/* FAVORITOS: um lugar só para todo o site (pedido do Iago, 03/12/2026: "os favoritos têm que ir para um mesmo lugar").
   Etapa 5 (reunião de 23/11, modelo MySide): funciona sem conta, guardado no navegador da pessoa (localStorage,
   chave "sellprime:favoritos"). Depois de 2 favoritos, um aviso convida a criar conta de comprador para guardar em
   qualquer aparelho; dá para fechar, e ele não volta a aparecer. Lista de verdade (na conta) depende do sistema do Pedro.
   - Qualquer botão com data-fav="<id do imóvel>" vira coração: alterna o favorito e fica aria-pressed="true".
   - Cada favorito guarda também nome, bairro/cidade e miniatura, para a lista do cabeçalho funcionar em páginas que não
     carregam os dados dos imóveis (corretor, blog).
   - Cabeçalho: [data-fav-conta] (número), [data-fav-lista] (lista), [data-fav-vazio] (texto de lista vazia).
     No celular, o coração ao lado do menu abre a janela #fav-janela.
   - Avisa as outras partes da página com o evento "sellprime:favoritos". */
(()=>{
const CHAVE='sellprime:favoritos',AVISO='sellprime:favoritos-aviso';
const ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const gravar=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const carregar=()=>{try{const v=JSON.parse(ler(CHAVE)||'[]');return Array.isArray(v)?v.map(x=>typeof x==='string'?{id:x}:x).filter(x=>x&&x.id):[]}catch(e){return []}};
let favs=carregar();
const salvar=()=>gravar(CHAVE,JSON.stringify(favs));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dados=id=>(window.SELLPRIME_IMOVEIS||[]).find(d=>d.id===id);
/* guarda (ou atualiza) nome, local e miniatura a partir dos dados da página, quando existem */
const ficha=id=>{const d=dados(id);return d?{id,n:d.nome,l:d.bairro+', '+d.cidade,f:(d.thumbs&&d.thumbs[0])||d.imgs[0]}:{id}};
favs=favs.map(f=>dados(f.id)?ficha(f.id):f);
const tem=id=>favs.some(f=>f.id===id);
const CORACAO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5Z"/></svg>';

function pintar(){
  document.querySelectorAll('[data-fav]').forEach(b=>{const on=tem(b.dataset.fav);b.setAttribute('aria-pressed',String(on));
    const r=b.querySelector('[data-fav-rotulo]');if(r)r.textContent=on?'Favorito':'Favoritar';
    b.setAttribute('aria-label',on?'Tirar dos favoritos':'Guardar nos favoritos')});
  document.querySelectorAll('[data-fav-conta]').forEach(c=>{c.textContent=favs.length;c.hidden=!favs.length});
  const itens=favs.filter(f=>f.n);
  document.querySelectorAll('[data-fav-lista]').forEach(ul=>{
    ul.innerHTML=itens.map(f=>'<li class="favl"><a class="favl__link" href="imovel.html?id='+encodeURIComponent(f.id)+'">'
      +(f.f?'<img src="'+esc(f.f)+'" alt="" width="64" height="48" loading="lazy" decoding="async">':'')
      +'<span class="favl__txt"><b>'+esc(f.n)+'</b><span>'+esc(f.l)+'</span></span></a>'
      +'<button class="favl__tirar" type="button" data-fav-tirar="'+esc(f.id)+'" aria-label="Tirar '+esc(f.n)+' dos favoritos"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg></button></li>').join('');
    ul.hidden=!itens.length});
  document.querySelectorAll('[data-fav-vazio]').forEach(p=>p.hidden=!!itens.length);
}

/* aviso depois do 2º favorito (uma vez só) */
function aviso(){
  if(ler(AVISO)||!document.createElement('dialog').showModal)return;
  gravar(AVISO,'visto');
  const dl=document.createElement('dialog');dl.className='fava';dl.setAttribute('aria-labelledby','fava-titulo');
  dl.innerHTML='<span class="fava__ico" aria-hidden="true">'+CORACAO+'</span><h2 class="fava__titulo" id="fava-titulo">Seus favoritos estão guardados apenas neste navegador.</h2>'
   +'<p>Que tal criar uma conta para salvá-los no seu perfil?</p>'
   +'<a class="btn" href="cadastro.html?perfil=comprador">Criar minha conta</a><button class="btn btn--ghost" type="button" data-fava-fechar>Agora não</button>';
  document.body.appendChild(dl);
  dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('[data-fava-fechar]'))dl.close()});
  dl.addEventListener('close',()=>dl.remove());
  dl.showModal();
}

const alternar=id=>{
  const antes=favs.length;
  favs=tem(id)?favs.filter(f=>f.id!==id):[...favs,ficha(id)];
  salvar();pintar();
  window.dispatchEvent(new CustomEvent('sellprime:favoritos',{detail:{ids:favs.map(f=>f.id),id}}));
  if(antes===1&&favs.length===2)setTimeout(aviso,350);
};
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-fav]');if(b){e.preventDefault();e.stopPropagation();alternar(b.dataset.fav);return}
  const t=e.target.closest('[data-fav-tirar]');if(t){e.preventDefault();e.stopPropagation();alternar(t.dataset.favTirar)}
},true);

/* celular: coração ao lado do menu abre a janela com a lista; "Meus favoritos" do menu também */
const jan=document.getElementById('fav-janela');
if(jan&&jan.showModal){
  const abrir=()=>{const p=document.getElementById('menu-painel'),mb=document.querySelector('.menu-btn');
    if(p&&!p.hidden&&mb)mb.click(); /* fecha o menu do celular antes */
    jan.showModal()};
  document.querySelectorAll('[data-fav-abrir]').forEach(b=>b.addEventListener('click',abrir));
  document.querySelectorAll('.mp [data-favoritos]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();abrir()}));
  jan.addEventListener('click',e=>{if(e.target===jan||e.target.closest('[data-fav-fechar]'))jan.close()});
}

/* outra aba mudou a lista: atualiza esta */
window.addEventListener('storage',e=>{if(e.key===CHAVE){favs=carregar();pintar()}});
window.SellPrimeFav={lista:()=>favs.map(f=>f.id),tem,alternar,pintar};
pintar();
})();
