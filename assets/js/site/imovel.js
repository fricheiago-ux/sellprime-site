/* Página de um imóvel (para o comprador; dados ilustrativos): lê ?id= e preenche com os dados de imoveis-data.js.
   Dois botões (reunião de 23/11/2026): "Quero agendar uma visita" abre o formulário SEM cadastro, que hoje monta a
   mensagem no WhatsApp (config.js) e depois vira lead no CRM; "Sou corretor" leva ao cadastro da plataforma.
   03/12/2026 (referências: ZAP e MySide): favoritar e compartilhar no canto da foto (no lugar do selo "Imóvel prime"),
   preço por m², descrição com "Ver descrição completa", itens com ícones, FAQ do imóvel, galeria em tela cheia com
   coluna lateral, carrossel de parecidos e faixa "Por que anunciar na SellPrime?" antes do rodapé.
   "Onde fica": o mapa animado voa do Brasil até a cidade quando aparece na tela.
*/
(()=>{
const DADOS=window.SELLPRIME_IMOVEIS||[],corpo=document.getElementById('im-corpo');if(!corpo)return;
const id=new URLSearchParams(location.search).get('id'),d=DADOS.find(x=>x.id===id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
if(!d){corpo.innerHTML='<div class="wrap im__nao"><h1 class="im__titulo">Não encontramos esse imóvel.</h1><a class="btn" href="imoveis.html">Ver todos os imóveis</a></div>';document.title='Imóvel não encontrado | SellPrime';return}
document.title=d.nome+' | SellPrime';
const f=[['Área',d.area+' m²']];if(d.quartos)f.push(['Quartos',d.quartos]);if(d.suites)f.push(['Suítes',d.suites]);if(d.vagas)f.push(['Vagas',d.vagas]);
const brlm2=Math.round(d.preco/d.area).toLocaleString('pt-BR'); /* preço por m² (03/12/2026) */
const cfg=window.SELLPRIME||{};
const WHATS_MSG='Olá! Tenho interesse neste imóvel da SellPrime:\n'+d.nome+' ('+d.bairro+', '+d.cidade+')\n'+location.href;
const WHATS='https://wa.me/'+cfg.whatsapp+'?text='+encodeURIComponent(WHATS_MSG);
const ANUNCIAR='cadastro.html'; /* cadastro de corretor (03/12/2026: botão virou "Anunciar imóvel como corretor") */
/* Google Maps: a base só tem bairro e cidade (sem rua), então o Maps abre no bairro */
const ENDERECO=d.bairro+', '+d.cidade+' - '+d.uf;
const MAPS='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ENDERECO);

/* Ícones de linha (24px, traço fino, cor herdada). Só os usados nesta página. */
const P={
 coracao:'<path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5Z"/>',
 compartilhar:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
 mapa:'<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5Z"/><path d="M9 4v13.5M15 6.5V20"/>',
 fotos:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="m21 16-5-5-8 8"/>',
 seta:'<path d="m9 5 7 7-7 7"/>',
 fechar:'<path d="M5 5l14 14M19 5 5 19"/>',
 calendario:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
 sino:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 check:'<path d="m6 12.5 4 4 8-9"/>',
 video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
 pessoa:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5a7 7 0 0 1 14 0"/>',
 whats:'<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8Z"/><path d="M9.5 9.5c0 2.5 2.5 5 5 5l1-1.4-1.8-.9-.9.8c-.9-.4-1.9-1.4-2.3-2.3l.8-.9-.9-1.8Z"/>',
 casa:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4Z"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
 varanda:'<path d="M3 11h18M5 11v9M9 11v9M15 11v9M19 11v9M3 20h18"/><path d="M6 11V4h12v7"/>',
 gourmet:'<path d="M4 10h16M6 10l1 10h10l1-10"/><path d="M9 6c0-1 1-1 1-2M12 6c0-1 1-1 1-2M15 6c0-1 1-1 1-2"/>',
 churrasqueira:'<path d="M4 9h16a8 8 0 0 1-16 0Z"/><path d="M8 16l-2 5M16 16l2 5M9 5c0-1 1-1 1-2M14 5c0-1 1-1 1-2"/>',
 piscina:'<path d="M3 17c2 0 2 1.5 4.5 1.5S10 17 12 17s2 1.5 4.5 1.5S19 17 21 17"/><path d="M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0"/><path d="M8 9h8"/>',
 jardim:'<path d="M12 21v-8"/><path d="M12 13c-4 0-6-3-6-7 4 0 6 3 6 7Z"/><path d="M12 15c3 0 5-2 5-5-3 0-5 2-5 5Z"/><path d="M5 21h14"/>',
 quintal:'<path d="M3 21h18M5 21V11M19 21V11M3 13h18M3 17h18"/>',
 lareira:'<path d="M3 4h18v3H3zM5 7v13h14V7"/><path d="M12 17c-2 0-3-1.2-3-2.7 0-2 3-3.3 3-5.3 1 1.6 3 3 3 5.3 0 1.5-1 2.7-3 2.7Z"/>',
 armarios:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M10 11v2M14 11v2"/>',
 cozinha:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 9h16"/><circle cx="9" cy="6" r=".8"/><circle cx="13" cy="6" r=".8"/><rect x="7" y="12" width="10" height="6" rx="1"/>',
 escritorio:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20h8M12 16v4"/>',
 pedireito:'<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
 terraco:'<path d="M3 20h18M5 20v-6h14v6"/><path d="M12 14V4M12 4c-3 0-6 2-7 4h14c-1-2-4-4-7-4Z"/>',
 mobiliado:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3Z"/><path d="M5 18v2M19 18v2"/>',
 ar:'<rect x="3" y="5" width="18" height="7" rx="1.5"/><path d="M7 9h10M8 15c0 2-1 2-1 4M12 15v4M16 15c0 2 1 2 1 4"/>',
 servico:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><circle cx="12" cy="13" r="4"/><path d="M8 6h2"/>',
 closet:'<path d="M12 7a2 2 0 1 1 2-2"/><path d="M12 7v2L3 16h18l-9-7"/>',
 plano:'<path d="M3 17h18M5 13l7-6 7 6"/>',
 apoio:'<path d="M5 20V10l7-5 7 5v10Z"/><path d="M10 20v-5h4v5"/>',
 lavabo:'<path d="M5 11h14a7 7 0 0 1-14 0Z"/><path d="M12 11V6a2 2 0 0 1 4 0M9 21h6M12 18v3"/>',
 aquecimento:'<path d="M12 21c-3.3 0-6-2.4-6-5.6 0-3.9 4-6.3 6-11.4 2 5.1 6 7.5 6 11.4 0 3.2-2.7 5.6-6 5.6Z"/><path d="M12 18c-1.4 0-2.5-1-2.5-2.3 0-1.4 1.5-2.4 2.5-4.2 1 1.8 2.5 2.8 2.5 4.2 0 1.3-1.1 2.3-2.5 2.3Z"/>',
 madeira:'<path d="M3 6h18M3 12h18M3 18h18M9 6v6M15 12v6M6 18v3M18 3v3"/>',
 marcenaria:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M12 10v10M9 7h6M10 15h0M14 15h0"/>',
 garagem:'<path d="M3 10 12 4l9 6v10H3Z"/><path d="M7 20v-7h10v7M7 16h10"/>',
 vista:'<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 portaria:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
 elevador:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="m9 10 3-3 3 3M9 14l3 3 3-3"/>',
 academia:'<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
 salao:'<path d="M5 3h14l-2 7a5 5 0 0 1-10 0Z"/><path d="M12 15v6M8 21h8"/>',
 playground:'<path d="M4 21V6l4-3 4 3v15M4 10h8"/><path d="M12 12l8 8"/>',
 pet:'<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12 12c-3 0-5 3-5 5 0 1.5 1 2.5 2.5 2.5 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.5 0 2.5-1 2.5-2.5 0-2-2-5-5-5Z"/>',
 seguranca:'<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
 quadra:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.5"/>',
 bicicletario:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9 8 6H6M15 9l-1-3h2"/>'
};
/* logo do WhatsApp (preenchido, para o botão verde e o aviso) e pino do Google Maps (vermelho, como o do Maps) */
const ZAP_LOGO='<svg class="ico ico--zap" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z"/></svg>';
const GMAPS='<svg class="ico ico--gmaps" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.6" fill="#B31412"/></svg>';
const ico=(k,cls)=>'<svg class="'+(cls||'ico')+'" viewBox="0 0 24 24" aria-hidden="true">'+(P[k]||'')+'</svg>';
/* nome e ícone de cada item (as chaves vêm de imoveis-base.js, SELLPRIME_ITENS) */
const ITENS={varanda:['Varanda','varanda'],gourmet:['Varanda gourmet','gourmet'],churrasqueira:['Churrasqueira','churrasqueira'],
 piscina_priv:['Piscina privativa','piscina'],jardim:['Jardim','jardim'],quintal:['Quintal','quintal'],lareira:['Lareira','lareira'],
 armarios:['Armários embutidos','armarios'],cozinha_int:['Cozinha integrada','cozinha'],escritorio:['Escritório','escritorio'],
 pe_direito:['Pé-direito duplo','pedireito'],terraco:['Terraço','terraco'],mobiliado:['Mobiliado','mobiliado'],ar:['Ar-condicionado','ar'],
 servico:['Área de serviço','servico'],lavabo:['Lavabo','lavabo'],aquecimento:['Aquecimento a gás','aquecimento'],
 madeira:['Piso de madeira','madeira'],marcenaria:['Marcenaria sob medida','marcenaria'],garagem:['Garagem coberta','garagem'],closet:['Closet','closet'],plano:['Terreno plano','plano'],apoio:['Construção de apoio','apoio'],
 portaria:['Portaria 24 horas','portaria'],elevador:['Elevador','elevador'],piscina:['Piscina','piscina'],academia:['Academia','academia'],
 salao:['Salão de festas','salao'],playground:['Playground','playground'],pet:['Pet place','pet'],seguranca:['Segurança 24 horas','seguranca'],
 quadra:['Quadra esportiva','quadra'],bicicletario:['Bicicletário','bicicletario']};
/* OS TRÊS BOTÕES (03/12/2026, pedido do Iago): os mesmos no cartão de preço, no "Gostou deste imóvel?" e na coluna
   da galeria em tela cheia. Balões de cores diferentes, com ícone: agendar (petróleo), WhatsApp (verde oficial) e
   anunciar (claro com borda). */
const ACOES='<div class="im__acoes"><button class="btn btn--visita" type="button" data-visita>'+ico('calendario')+'Agendar visita</button>'
 +'<a class="btn btn--whats" href="'+WHATS+'" target="_blank" rel="noopener" data-whats>'+ZAP_LOGO+'Falar no WhatsApp</a>'
 +'<a class="btn btn--anunciar" href="'+ANUNCIAR+'">'+ico('casa')+'Anunciar imóvel como corretor</a></div>';
const itensIm=d.itens.im.filter(k=>ITENS[k]).map(k=>ITENS[k]);
if(d.vista)itensIm.push([d.vista,'vista']); /* "sol da manhã/tarde" saiu dos destaques (03/12/2026: o Iago achou pouco crível) */
const itensCond=d.itens.cond.filter(k=>ITENS[k]).map(k=>ITENS[k]);
const ul=arr=>'<ul class="im__itens">'+arr.map(([n,k])=>'<li>'+ico(k)+'<span>'+esc(n)+'</span></li>').join('')+'</ul>';
/* DESTAQUES com seletor "Imóvel" / "Condomínio" logo abaixo do título (pedido do Iago, 03/12/2026): a pessoa escolhe
   qual lista ver. Se só existir uma das listas (casa de rua, terreno), não há seletor. */
const DESTAQUES=!(itensIm.length||itensCond.length)?'':'<div class="im__itensbloco"><h2 class="im__h2" id="imd-titulo">Destaques</h2>'
 +(itensIm.length&&itensCond.length
  ?'<div class="im__abas" role="tablist" aria-labelledby="imd-titulo"><button type="button" role="tab" id="imd-aba-im" aria-selected="true" aria-controls="imd-im">Imóvel</button><button type="button" role="tab" id="imd-aba-cond" aria-selected="false" aria-controls="imd-cond" tabindex="-1">Condomínio</button></div>'
   +'<div class="im__abapainel" role="tabpanel" id="imd-im" aria-labelledby="imd-aba-im">'+ul(itensIm)+'</div><div class="im__abapainel" role="tabpanel" id="imd-cond" aria-labelledby="imd-aba-cond" hidden>'+ul(itensCond)+'</div>'
  :'<p class="im__sub">'+(itensIm.length?'No imóvel':'No condomínio')+'</p>'+ul(itensIm.length?itensIm:itensCond))
 +'</div>';
/* PLANTA: só aparece quando o imóvel tem planta enviada pelo corretor ou pelo proprietário */
const PLANTA=d.planta?'<div class="im__planta"><h2 class="im__h2">Planta</h2><a href="'+esc(d.planta)+'" target="_blank" rel="noopener"><img src="'+esc(d.planta)+'" alt="Planta de '+esc(d.nome)+'" loading="lazy" decoding="async"></a><p class="im__nota">Planta enviada pelo anunciante. Toque para ampliar.</p></div>':'';

/* botões de favoritar e compartilhar (favoritos.js cuida do coração; o compartilhar fica neste arquivo) */
const BOT_FAV=(cls)=>'<button class="'+cls+'" type="button" data-fav="'+esc(d.id)+'" aria-pressed="false" aria-label="Guardar nos favoritos">'+ico('coracao')+'<span data-fav-rotulo>Favoritar</span></button>';
const BOT_COMP=(cls)=>'<button class="'+cls+'" type="button" data-compartilhar aria-haspopup="true">'+ico('compartilhar')+'<span>Compartilhar</span></button>';

/* resumo técnico (cartão e galeria em tela cheia), no formato da MySide */
const resumo=[['Tipo',d.tipo],['Área',d.area+' m²']];
if(d.quartos)resumo.push(['Quartos',d.quartos]);if(d.suites)resumo.push(['Suítes',d.suites]);if(d.vagas)resumo.push(['Vagas',d.vagas]);
resumo.push(['Valor do m²','R$ '+brlm2]);
const RESUMO='<dl class="im__resumo">'+resumo.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>';

/* Fotos no topo: no computador, mosaico de 1 foto grande + até 4 menores, mais largo que o texto (1440px);
   no celular, carrossel de ponta a ponta. Clicar em qualquer foto abre a galeria em tela cheia (padrão do ZAP).
   No canto da foto grande, discretos: favoritar e compartilhar (no lugar do selo "Imóvel prime", pedido de 03/12). */
const mosaico=d.imgs.slice(0,5);
const fotos='<div class="im__fotos wrap wrap--larga"><div class="im__mosaico im__mosaico--'+mosaico.length+'" aria-label="Fotos do imóvel">'
 +mosaico.map((s,i)=>'<button class="im__foto" type="button" data-foto="'+i+'" aria-label="Abrir as fotos em tela cheia (foto '+(i+1)+' de '+d.imgs.length+')"><img src="'+esc(s)+'" alt="'+esc(i?d.nome+', foto '+(i+1):d.nome+', '+d.cidade)+'" width="1200" height="900"'+(i?' loading="lazy" decoding="async"':' fetchpriority="high"')+'></button>').join('')
 +'</div><div class="im__fotoacoes">'+BOT_FAV('im__redondo')+'</div>'
 /* canto de baixo, à esquerda da foto principal (03/12/2026): mapa (desce até "Onde fica"), compartilhar e fotos */
 +'<div class="im__fotobase"><a class="im__pilula" href="#im-onde">'+ico('mapa')+'<span>Mapa</span></a>'+BOT_COMP('im__pilula')
 +'<button class="im__pilula im__todas" type="button" data-foto="0">'+ico('fotos')+'Ver as '+d.imgs.length+' fotos</button></div></div>';

/* descrição: texto do imóvel + bullets do imóvel (o parágrafo padrão saiu em 03/12/2026, pedido do Iago); fechada em uma altura, com "Ver descrição
   completa" (como no Mercado Livre). O botão só aparece se o texto passar da altura. */
const bullets=[d.tipo+' com '+d.area+' m²'];
if(d.quartos)bullets.push(d.quartos+(d.quartos>1?' quartos':' quarto')+(d.suites?', sendo '+d.suites+(d.suites>1?' suítes':' suíte'):''));
if(d.vagas)bullets.push(d.vagas+(d.vagas>1?' vagas de garagem':' vaga de garagem'));
if(d.vista)bullets.push(d.vista);
itensIm.filter(([,k])=>k!=='vista').forEach(([n])=>bullets.push(n));
if(itensCond.length)bullets.push('Condomínio com '+itensCond.map(([n])=>n.toLowerCase()).join(', '));
bullets.push('Valor do m²: R$ '+brlm2);
const DESC='<div class="im__descbloco"><p class="im__sub">Descrição</p><div class="im__desctexto" id="im-desc">'
  +'<p>'+esc(d.descricao)+'</p><ul>'+bullets.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'
 +'<button class="im__descmais" type="button" aria-expanded="false" aria-controls="im-desc" hidden>Ver descrição completa</button></div>';

/* perguntas frequentes sobre ESTE imóvel (montadas com os dados dele; formato da faq.css/faq.js da home) */
const local=d.bairro+', em '+d.cidade+' ('+d.uf+')';
const faq=[
 ['Qual o valor deste imóvel?','O valor de venda é '+brl(d.preco)+', cerca de R$ '+brlm2+' por metro quadrado.'],
 ['Onde fica o imóvel?','Fica no bairro '+local+'.'],
 [d.quartos?'Quantos quartos e vagas o imóvel tem?':'Qual o tamanho do terreno?',d.quartos?'São '+d.quartos+(d.quartos>1?' quartos':' quarto')+(d.suites?' ('+d.suites+(d.suites>1?' suítes':' suíte')+')':'')+(d.vagas?' e '+d.vagas+(d.vagas>1?' vagas':' vaga')+' de garagem':'')+', em '+d.area+' m².':'São '+d.area+' m².'],
 itensCond.length?['O que o condomínio oferece?',itensCond.map(([n])=>n).join(', ')+'.']:['O imóvel fica em condomínio?','Não. É '+(d.tipo==='Terreno'?'um terreno':'uma casa')+' de rua, sem taxa de condomínio.'],
 ['Como agendo uma visita?','Toque em "Quero agendar uma visita", escreva o seu nome e o seu WhatsApp e a gente combina o dia com você pelo WhatsApp. Não precisa de cadastro.'],
 ['A SellPrime vende o imóvel?','Não. A SellPrime conecta você ao corretor parceiro que apresenta este imóvel. A negociação acontece entre você e o corretor.']
];
const FAQ='<section class="faq im__faq" aria-labelledby="im-faq-titulo"><div class="faq__in"><div class="faq__cab"><p class="im__sub">Perguntas frequentes</p><h2 class="im__h2" id="im-faq-titulo">Dúvidas sobre este imóvel</h2>'
 +'<p class="faq__ajuda">Não achou a resposta? <a href="'+WHATS+'" target="_blank" rel="noopener" data-whats>Pergunte pelo WhatsApp</a>.</p></div><ul class="faq__lista">'
 +faq.map(([q,r],i)=>'<li class="faq__item"><h3><button class="faq__q" type="button" id="imf-q'+i+'" aria-expanded="false" aria-controls="imf-a'+i+'"><span class="faq__t">'+esc(q)+'</span><span class="faq__ico" aria-hidden="true"></span></button></h3><div class="faq__a" id="imf-a'+i+'" role="region" aria-labelledby="imf-q'+i+'"><div><p>'+esc(r)+'</p></div></div></li>').join('')
 +'</ul></div></section>';

/* "Outros imóveis parecidos": mesmo tipo primeiro, depois mesma cidade, depois preço mais perto. Carrossel. */
const parecidos=DADOS.filter(x=>x.id!==d.id).map(x=>({x,p:(x.tipo===d.tipo)*4+(x.cidade===d.cidade)*2-Math.abs(Math.log(x.preco/d.preco))}))
 .sort((a,b)=>b.p-a.p).slice(0,8).map(o=>o.x);
const CARROSSEL='<section class="im__parecidos" aria-labelledby="im-par-titulo"><div class="im__parcab"><h2 class="im__h2" id="im-par-titulo">Outros imóveis parecidos que você pode gostar</h2>'
 +'<div class="im__parsetas"><button type="button" class="im__redondo" data-par="-1" aria-label="Anteriores">'+ico('seta','ico ico--esq')+'</button><button type="button" class="im__redondo" data-par="1" aria-label="Próximos">'+ico('seta')+'</button></div></div>'
 +'<ul class="im__partrilho" id="im-partrilho">'+parecidos.map(o=>'<li data-fotos="'+esc((o.thumbs||o.imgs).join('|'))+'"><a href="imovel.html?id='+encodeURIComponent(o.id)+'"><figure><img src="'+esc(o.thumbs[0]||o.imgs[0])+'" alt="" width="800" height="600" loading="lazy" decoding="async"></figure>'
 +'<b>'+esc(o.nome)+'</b><span class="im__parlocal">'+esc(o.bairro+', '+o.cidade)+'</span><span class="im__parinfo">'+o.area+' m²'+(o.quartos?' · '+o.quartos+(o.quartos>1?' quartos':' quarto'):'')+'</span><span class="im__parpreco">'+brl(o.preco)+'</span></a><button class="fav-btn" type="button" data-fav="'+esc(o.id)+'" aria-pressed="false" aria-label="Guardar nos favoritos"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.6 13a4.6 4.6 0 0 1 6.5-6.5l.9.9.9-.9a4.6 4.6 0 0 1 6.5 6.5Z"/></svg></button></li>').join('')+'</ul></section>';

/* Embaixo das fotos, duas colunas (a partir de 1280px): informações à esquerda e um cartão com preço, preço por m²,
   botões e ações à direita, que acompanha a rolagem. No celular, uma coluna com o cartão logo depois do título. */
/* endereço completo da foto, montado a partir da página: dentro de uma variável CSS, um caminho relativo seria lido
   a partir da pasta do CSS (assets/css/site/) e a foto não carregava (erro visto em 03/12/2026) */
const abs=p=>new URL(p,location.href).href;
corpo.innerHTML=fotos
+'<div class="wrap"><div class="im__grade">'
+'<div class="im__cabeca"><h1 class="im__titulo">'+esc(d.nome)+'</h1><p class="im__local">'+esc(d.cidade+' · '+d.bairro+' · '+d.tipo)+'</p></div>'
+'<aside class="im__card" aria-label="Preço e contato"><p class="im__sub">Valor de venda</p><p class="im__preco">'+brl(d.preco)+'</p><p class="im__m2">R$ '+brlm2+' por m²</p>'+ACOES
+'<div class="im__cardacoes">'+BOT_FAV('im__texto')+BOT_COMP('im__texto')+'<a class="im__texto im__alerta" href="cadastro.html?perfil=comprador" data-alerta>'+ico('sino')+'<span>Criar alerta</span></a></div></aside>'
+'<div class="im__info">'
+'<dl class="im__ficha">'+f.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>'
+DESTAQUES
+DESC
+PLANTA
+'<div class="im__onde" id="im-onde"><p class="im__sub">Onde fica</p><a class="im__mapalink" id="im-mapalink" href="'+MAPS+'" target="_blank" rel="noopener" aria-label="Ver '+esc(d.bairro+', '+d.cidade)+' no Google Maps">'
+'<div class="im__mapa" id="im-mapa"></div><div class="im__gmaps" id="im-gmaps" aria-hidden="true"></div><span class="im__vermaps">'+GMAPS+'Ver no Maps</span></a></div>'
+FAQ
+'</div></div>'
/* banner com a foto principal do próprio imóvel (decisão do Iago, 03/12/2026): computador usa a foto grande, celular
   a miniatura de 800px. Sem foto, fica a imagem padrão do CSS (banner-gostou.webp). */
+'<div class="im__cta"'+(d.imgs[0]?' style="--cta-foto:url(&quot;'+esc(abs(d.imgs[0]))+'&quot;);--cta-foto-p:url(&quot;'+esc(abs(d.thumbs[0]||d.imgs[0]))+'&quot;)"':'')+'><div><h2>Gostou deste imóvel?</h2><p>Agende uma visita para conhecer de perto.</p></div>'+ACOES.replace(/<a class="btn btn--whats"[\s\S]*?<\/a>/,'')+'</div>' /* sem o WhatsApp aqui (pedido de 03/12/2026) */
+CARROSSEL+'</div>'
/* faixa antes do rodapé (pedido de 03/12/2026): por que anunciar na SellPrime */
+'<section class="im__anunciar" aria-labelledby="im-anun-titulo"><div class="wrap im__anunin"><h2 id="im-anun-titulo">Por que anunciar na SellPrime?</h2>'
+'<p>A SellPrime aproxima, num só lugar, quem quer vender, quem procura o imóvel certo e o corretor parceiro que apresenta cada um. E nada entra no ar sem passar por uma curadoria minuciosa, imóvel por imóvel. Assim o seu imóvel chega a quem de fato procura por ele, e não se perde no meio de milhares de anúncios.</p>'
+'<a class="btn" href="proprietario.html">Quero anunciar meu imóvel</a></div></section>';

/* galeria em tela cheia (padrão ZAP): fotos à esquerda, coluna à direita com ações, resumo técnico e CTAs */
const gal=document.getElementById('galeria');
if(gal){
 gal.innerHTML='<div class="gal__fotos"><div class="gal__topo"><span class="gal__conta" id="gal-conta" aria-live="polite"></span><button class="gal__x" type="button" id="gal-fechar" aria-label="Fechar as fotos">'+ico('fechar')+'</button></div>'
  +'<div class="gal__trilho" id="gal-trilho" tabindex="0" aria-label="Fotos (use as setas do teclado)">'+d.imgs.map((s,i)=>'<figure class="gal__foto"><img src="'+esc(s)+'" alt="'+esc(d.nome+', foto '+(i+1))+'" width="1200" height="900" loading="lazy" decoding="async">'+(d.legendas[i]?'<figcaption>'+esc(d.legendas[i])+'</figcaption>':'')+'</figure>').join('')+'</div>'
  +'<button class="gal__seta gal__seta--esq" type="button" data-gal="-1" aria-label="Foto anterior">'+ico('seta','ico ico--esq')+'</button><button class="gal__seta gal__seta--dir" type="button" data-gal="1" aria-label="Próxima foto">'+ico('seta')+'</button>'
  +'<div class="gal__miniaturas">'+d.thumbs.map((s,i)=>'<button type="button" data-ir="'+i+'" aria-label="Ver foto '+(i+1)+'"><img src="'+esc(s)+'" alt="" width="160" height="120" loading="lazy" decoding="async"></button>').join('')+'</div></div>'
  +'<aside class="gal__lado"><div class="gal__acoes">'+BOT_FAV('im__texto')+BOT_COMP('im__texto')+'</div>'
  +'<p class="im__local">'+esc(d.cidade+' · '+d.bairro)+'</p><h2 class="gal__nome">'+esc(d.nome)+'</h2><p class="im__preco">'+brl(d.preco)+'</p>'+RESUMO
  +ACOES+'</aside>';
 const trilho=document.getElementById('gal-trilho'),conta=document.getElementById('gal-conta'),minis=[...gal.querySelectorAll('[data-ir]')];
 const atual=()=>Math.round(trilho.scrollLeft/trilho.clientWidth);
 const ir=(i,suave)=>{i=Math.max(0,Math.min(d.imgs.length-1,i));trilho.scrollTo({left:i*trilho.clientWidth,behavior:suave?'smooth':'auto'});marcar(i)};
 const marcar=i=>{conta.textContent=(i+1)+' de '+d.imgs.length;minis.forEach((m,j)=>m.setAttribute('aria-current',String(j===i)))};
 let t;trilho.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>marcar(atual()),80)},{passive:true});
 gal.addEventListener('click',e=>{const s=e.target.closest('[data-gal]'),m=e.target.closest('[data-ir]');
  if(s)ir(atual()+Number(s.dataset.gal),true);if(m)ir(Number(m.dataset.ir),true);if(e.target===gal)gal.close()});
 trilho.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();ir(atual()+1,true)}if(e.key==='ArrowLeft'){e.preventDefault();ir(atual()-1,true)}});
 document.getElementById('gal-fechar').addEventListener('click',()=>gal.close());
 document.addEventListener('click',e=>{const f=e.target.closest('.im [data-foto]');if(!f||!gal.showModal)return;
  gal.showModal();document.documentElement.classList.add('sem-rolar');ir(Number(f.dataset.foto),false);trilho.focus({preventScroll:true})});
 gal.addEventListener('close',()=>document.documentElement.classList.remove('sem-rolar'));
}

/* compartilhar: no celular, a janela de compartilhar do próprio aparelho; no computador, um menu com
   "Copiar link" e "Enviar pelo WhatsApp" */
const COMP_TXT=d.nome+' ('+d.bairro+', '+d.cidade+') na SellPrime';
let menu;
const fecharMenu=()=>{if(menu){menu.remove();menu=null}};
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-compartilhar]');
 if(!b){if(menu&&!e.target.closest('.comp'))fecharMenu();return}
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:d.nome,text:COMP_TXT,url:location.href})}catch(err){}return}
 if(menu){fecharMenu();return}
 menu=document.createElement('div');menu.className='comp';menu.setAttribute('role','menu');
 menu.innerHTML='<button type="button" role="menuitem" data-copiar>'+ico('link')+'<span>Copiar link</span></button><a role="menuitem" href="https://wa.me/?text='+encodeURIComponent(COMP_TXT+'\n'+location.href)+'" target="_blank" rel="noopener">'+ico('whats')+'<span>Enviar pelo WhatsApp</span></a>';
 b.closest('dialog,body').appendChild(menu);
 const r=b.getBoundingClientRect(),w=220;menu.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';menu.style.top=(r.bottom+8)+'px';
 menu.querySelector('[data-copiar]').addEventListener('click',async ev=>{ev.stopPropagation();const s=ev.currentTarget.querySelector('span');
  try{await navigator.clipboard.writeText(location.href);s.textContent='Link copiado'}catch(err){s.textContent='Não deu para copiar'}setTimeout(fecharMenu,1200)});
 menu.querySelector('[data-copiar]').focus();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')fecharMenu()});
addEventListener('scroll',fecharMenu,{passive:true});

/* "Ver descrição completa": só mostra o botão se o texto passar da altura fechada */
const desc=document.getElementById('im-desc'),dm=corpo.querySelector('.im__descmais');
if(desc&&dm){const checar=()=>{if(desc.classList.contains('is-aberta'))return;dm.hidden=desc.scrollHeight<=desc.clientHeight+4;desc.classList.toggle('is-cortada',!dm.hidden)};
 checar();if(document.fonts)document.fonts.ready.then(checar);
 dm.addEventListener('click',()=>{const abre=!desc.classList.contains('is-aberta');desc.classList.toggle('is-aberta',abre);desc.classList.toggle('is-cortada',!abre);
  dm.setAttribute('aria-expanded',String(abre));dm.textContent=abre?'Ver menos':'Ver descrição completa';if(!abre)desc.scrollIntoView({block:'nearest'})})}

/* seletor dos Destaques: clique ou setas do teclado trocam a lista */
const abas=[...corpo.querySelectorAll('.im__abas [role=tab]')];
const escolherAba=a=>{abas.forEach(b=>{const on=b===a;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on})};
abas.forEach((a,i)=>{a.addEventListener('click',()=>escolherAba(a));
 a.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();const b=abas[(i+(e.key==='ArrowRight'?1:-1)+abas.length)%abas.length];escolherAba(b);b.focus()})});

/* carrossel de parecidos: setas andam um cartão por vez */
const pt=document.getElementById('im-partrilho');
corpo.querySelectorAll('[data-par]').forEach(b=>b.addEventListener('click',()=>{const li=pt.querySelector('li');if(!li)return;
 pt.scrollBy({left:Number(b.dataset.par)*(li.getBoundingClientRect().width+parseFloat(getComputedStyle(pt).columnGap||0)),behavior:'smooth'})}));
if(window.SellPrimeFav)SellPrimeFav.pintar();
/* mapa "Onde fica": roda o voo quando aparece na tela */
const caixa=document.getElementById('im-mapa');
if(caixa&&window.SellPrimeMapa&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(async es=>{if(!es[0].isIntersecting)return;io.disconnect();
    try{const m=await SellPrimeMapa.criar(caixa);m.mostrar({uf:d.uf,cidades:[{cidade:d.cidade,uf:d.uf,n:1}]})}catch(err){}},{threshold:.35});
  io.observe(caixa);
}

/* "Ver no Maps": com mouse, ao passar por cima, o mapa desenhado dá lugar ao mapa do Google (carregado só nessa hora,
   para não pesar a página); o clique abre o Google Maps numa aba nova. No celular (sem mouse), só o botão e o clique. */
const ml=document.getElementById('im-mapalink'),gm=document.getElementById('im-gmaps');
if(ml&&gm&&matchMedia('(hover:hover)').matches){
 const carregar=()=>{if(gm.firstChild)return;const f=document.createElement('iframe');
  f.src='https://maps.google.com/maps?q='+encodeURIComponent(ENDERECO)+'&z=14&output=embed';f.title='Mapa do Google';f.tabIndex=-1;f.loading='lazy';
  f.addEventListener('load',()=>gm.classList.add('is-pronto'));gm.appendChild(f)};
 ml.addEventListener('mouseenter',carregar);ml.addEventListener('focus',carregar);
}

/* "Falar no WhatsApp": abre a conversa com a mensagem pronta (aba nova) e mostra o aviso aqui no site */
const zap=document.getElementById('zap');
if(zap&&zap.showModal){
 document.addEventListener('click',e=>{if(!e.target.closest('[data-whats]'))return;setTimeout(()=>{if(!zap.open)zap.showModal()},150)});
 zap.querySelectorAll('[data-zap-fechar]').forEach(b=>b.addEventListener('click',()=>zap.close()));
 zap.addEventListener('click',e=>{if(e.target===zap)zap.close()});
}

/* voltar: se a pessoa veio da galeria, volta para ela como estava (com os filtros); senão, o link normal */
const voltar=document.getElementById('im-voltar');
if(voltar)voltar.addEventListener('click',e=>{try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&/imoveis\.html/.test(document.referrer)&&history.length>1){e.preventDefault();history.back()}}catch(err){}});

/* ---------- CRIAR ALERTA (03/12/2026) ----------
   "Criar alerta" abre uma janela com o que será acompanhado (tipo, lugar e valor deste imóvel) e pede só o e-mail: sem senha e
   sem cadastro. O link continua apontando para o cadastro de comprador, para o caso de o navegador não ter <dialog>.
   ENVIO: [A DEFINIR], como o pedido de visita: tudo passa por enviarAlerta(); quando o CRM do Pedro for ligado, só ela muda.
   A regra de "parecido" (faixa de valor, bairros vizinhos) fica do lado do CRM: o site manda os dados deste imóvel. */
/* aceite da Política de privacidade: caixa obrigatória dos formulários (visita e alerta) */
function aceitou(id){const c=document.getElementById(id);if(!c)return true;const e=document.querySelector('[data-erro-de="'+id+'"]');
 c.setAttribute('aria-invalid',c.checked?'false':'true');if(e)e.textContent=c.checked?'':'Marque para continuar.';return c.checked}
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('.aceite input'))aceitou(e.target.id)});
function enviarAlerta(dados){ window.SELLPRIME_ULTIMO_ALERTA=dados; /* esperar o CRM do Pedro; até lá não envia */ }
const ale=document.getElementById('alerta');
if(ale&&ale.showModal){
 const f=document.getElementById('ale-form'),em=document.getElementById('ale-email'),erro=ale.querySelector('[data-erro-de="ale-email"]'),passos=[...ale.querySelectorAll('[data-ale-passo]')];
 const passo=k=>passos.forEach(p=>{p.hidden=p.dataset.alePasso!==String(k)});
 document.getElementById('ale-busca').innerHTML='<li><b>Tipo:</b> '+esc(d.tipo)+'</li><li><b>Onde:</b> '+esc(d.bairro)+', '+esc(d.cidade)+' ('+esc(d.uf)+')</li><li><b>Valor:</b> próximo de '+brl(d.preco)+'</li>';
 const certo=()=>{const bom=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());em.setAttribute('aria-invalid',bom?'false':'true');erro.textContent=bom?'':'Escreva um e-mail válido.';return bom};
 document.addEventListener('click',e=>{if(!e.target.closest('[data-alerta]'))return;e.preventDefault();passo(1);if(!ale.open)ale.showModal()});
 em.addEventListener('blur',()=>{if(em.value)certo()});
 f.addEventListener('submit',e=>{e.preventDefault();if(!certo()){em.focus();return}if(!aceitou('ale-aceite')){document.getElementById('ale-aceite').focus();return}
  enviarAlerta({email:em.value.trim(),aceitePrivacidade:true,imovel:d.id,tipo:d.tipo,bairro:d.bairro,cidade:d.cidade,uf:d.uf,preco:d.preco,link:location.href});
  passo(2);passos[1].focus()});
 ale.querySelectorAll('[data-ale-fechar]').forEach(b=>b.addEventListener('click',()=>ale.close()));
 ale.addEventListener('click',e=>{if(e.target===ale)ale.close()});
}

/* ---------- AGENDAR VISITA em 3 etapas (03/12/2026, no formato da MySide) ----------
   1) tipo de visita; 2) dia e horário; 3) nome, e-mail e celular; depois, a confirmação com o "check".
   ENVIO: [A DEFINIR] ainda não há para onde mandar o pedido (o CRM do Pedro não está ligado). Tudo passa por
   enviarVisita(): quando o destino for decidido, só essa função muda. */
const HORARIOS=['09:00','10:00','11:00','14:00','15:00','16:00','17:00']; /* [A DEFINIR] horários escolhidos pelo Claude */
const DIAS_N=14;
function enviarVisita(dados){ window.SELLPRIME_ULTIMA_VISITA=dados; /* decisão do Iago (03/12/2026): esperar o CRM do Pedro; até lá não envia */ }
const dlg=document.getElementById('visita');
if(dlg&&dlg.showModal){
 const $=sel=>dlg.querySelector(sel),passos=[...dlg.querySelectorAll('[data-passo]')],estado={tipo:'',dia:'',hora:''};
 $('#vis-imovel').textContent=d.nome+' · '+d.bairro+', '+d.cidade;
 /* dias: a partir de amanhã */
 const SEM=['dom','seg','ter','qua','qui','sex','sáb'],MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
 const hoje=new Date();hoje.setHours(12,0,0,0);
 const dias=[...Array(DIAS_N)].map((_,i)=>{const x=new Date(hoje);x.setDate(hoje.getDate()+i+1);return x});
 $('#vis-dias').innerHTML=dias.map(x=>{const v=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
  return '<button type="button" class="vis__dia" data-dia="'+v+'" aria-pressed="false"><span>'+SEM[x.getDay()]+'</span><b>'+x.getDate()+'</b><span>'+MES[x.getMonth()]+'</span></button>'}).join('');
 $('#vis-horas').innerHTML=HORARIOS.map(h=>'<button type="button" class="vis__hora" data-hora="'+h+'" aria-pressed="false">'+h+'</button>').join('');
 const fmtDia=v=>{const [a,m,dd]=v.split('-').map(Number),x=new Date(a,m-1,dd);return SEM[x.getDay()]+', '+dd+' de '+MES[m-1]};
 const ir=n=>{passos.forEach(p=>p.hidden=p.dataset.passo!==String(n));
  $('#vis-etapa').textContent=n<=3?'Etapa '+n+' de 3':'';$('#vis-etapa').hidden=n>3;$('#vis-voltar').hidden=n===1||n>3;
  const alvo=dlg.querySelector('[data-passo="'+n+'"]');const f=alvo.querySelector('[aria-pressed],input,button.btn,[tabindex="-1"]');if(f)f.focus()};
 let n=1;
 const pronto=()=>{$('[data-passo="1"] .vis__seguir').disabled=!estado.tipo;$('[data-passo="2"] .vis__seguir').disabled=!(estado.dia&&estado.hora)};
 const escolher=(grupo,attr,valor)=>{dlg.querySelectorAll('['+attr+']').forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute(attr)===valor)));estado[grupo]=valor;pronto()};
 dlg.addEventListener('click',e=>{
  const t=e.target.closest('[data-tipo]'),di=e.target.closest('[data-dia]'),h=e.target.closest('[data-hora]');
  if(t)escolher('tipo','data-tipo',t.dataset.tipo);if(di)escolher('dia','data-dia',di.dataset.dia);if(h)escolher('hora','data-hora',h.dataset.hora);
  if(e.target.closest('.vis__seguir')&&!e.target.closest('.vis__seguir').disabled){n++;ir(n)}
  if(e.target===dlg)dlg.close()});
 $('#vis-voltar').addEventListener('click',()=>{n=Math.max(1,n-1);ir(n)});
 dlg.querySelectorAll('[data-vis-fechar]').forEach(b=>b.addEventListener('click',()=>dlg.close()));
 const abrir=()=>{n=1;Object.keys(estado).forEach(k=>estado[k]='');dlg.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'));pronto();dlg.showModal();ir(1)};
 document.addEventListener('click',e=>{if(e.target.closest('[data-visita]'))abrir()});
 /* etapa 3: dados de contato */
 const form=$('#vis-form');
 const REGRAS={'vis-nome':[v=>v.trim().length>=2,'Escreva o seu nome.'],'vis-email':[v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),'Escreva um e-mail válido.'],'vis-cel':[v=>v.replace(/\D/g,'').length>=10,'Escreva o celular com DDD.']};
 const validar=id=>{const el=document.getElementById(id),[bom,msg]=REGRAS[id],certo=bom(el.value);
  el.setAttribute('aria-invalid',certo?'false':'true');form.querySelector('[data-erro-de="'+id+'"]').textContent=certo?'':msg;return certo};
 Object.keys(REGRAS).forEach(id=>document.getElementById(id).addEventListener('blur',()=>validar(id)));
 form.addEventListener('submit',e=>{
  e.preventDefault();
  if(Object.keys(REGRAS).map(validar).concat(aceitou('vis-aceite')).includes(false)){form.querySelector('[aria-invalid=true]').focus();return}
  const v=k=>(form.elements[k].value||'').trim(),tipoTxt=estado.tipo==='video'?'Por vídeo chamada':'Presencial';
  enviarVisita({aceitePrivacidade:true,imovel:d.id,nomeImovel:d.nome,link:location.href,tipo:tipoTxt,dia:estado.dia,hora:estado.hora,nome:v('nome'),email:v('email'),celular:v('celular')});
  $('#vis-resumo').innerHTML='<div><dt>Visita</dt><dd>'+tipoTxt+'</dd></div><div><dt>Quando</dt><dd>'+fmtDia(estado.dia)+', às '+estado.hora+'</dd></div><div><dt>Imóvel</dt><dd>'+esc(d.nome)+'</dd></div>';
  n=4;ir(4);
 });
}
})();
