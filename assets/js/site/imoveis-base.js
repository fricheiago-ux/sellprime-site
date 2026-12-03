/* BASE ÚNICA de imóveis do site (22/11/2026): a home, a página do proprietário, a página do imóvel, o popup de prévia,
   o corredor e o mapa leem daqui. TODOS ILUSTRATIVOS: valores e textos inventados só para mostrar o site.
   Trocar pelos imóveis reais quando o CRM for integrado. Fotos: assets/img/imoveis/<id>/ (uma pasta por imóvel,
   cada foto com a miniatura "-thumb" de 800px ao lado). fotos: nomes dos arquivos, a principal primeiro.
   fin: venda | aluguel. A SellPrime é só venda: os de aluguel ficam guardados aqui, fora do site (filtro em quem lê).
   Primeiro bloco: imóveis com fotos geradas por IA (08 a 09/11). Campos só deles: pet, varanda, sol (manha | tarde |
   dia), vista. Segundo bloco: os 10 que eram da vitrine do proprietário (fotos de banco de imagens livre, créditos em
   _nao-publicar/relatorios/fotos-vitrine-creditos.md). Campos só deles: suites e destaques (escritos à mão);
   pet, varanda e sol não foram informados, por isso não aparecem. */
window.SELLPRIME_BASE=[
{id:'casa-concreto-sp',titulo:'Casa de concreto e madeira',tipo:'Casa',fin:'venda',bairro:'Jardim Europa',cidade:'São Paulo',uf:'SP',preco:6800000,area:420,quartos:4,vagas:4,pet:true,varanda:true,sol:'tarde',vista:'',desc:'Casa de dois andares com concreto aparente, ripado de madeira e jardim tropical. Sala integrada ao jardim e luz dourada no fim da tarde.',fotos:['fachada','sala','cozinha','quarto','varanda','detalhe']},
{id:'apto-savassi-mg',titulo:'3 quartos na Savassi',tipo:'Apartamento',fin:'venda',bairro:'Savassi',cidade:'Belo Horizonte',uf:'MG',preco:750000,area:85,quartos:3,vagas:1,pet:true,varanda:false,sol:'manha',vista:'',desc:'Prédio com portaria, sala com janela grande e três quartos com armário embutido. Perto de padaria, farmácia e do comércio da Savassi.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'predio-ipanema-rj',titulo:'Frente ao mar em Ipanema',tipo:'Apartamento',fin:'venda',bairro:'Ipanema',cidade:'Rio de Janeiro',uf:'RJ',preco:7200000,area:140,quartos:3,vagas:2,pet:true,varanda:true,sol:'manha',vista:'Vista para o mar',desc:'Prédio de frente para a praia, com sol da manhã o ano todo. Ambientes claros, cozinha em verde sálvia e varanda aberta para o mar.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'apto-agua-verde-pr',titulo:'2 quartos na Água Verde',tipo:'Apartamento',fin:'aluguel',bairro:'Água Verde',cidade:'Curitiba',uf:'PR',preco:2400,area:63,quartos:2,vagas:1,pet:false,varanda:false,sol:'tarde',vista:'',desc:'Apartamento mobiliado com sala ampla e cozinha equipada, a poucas quadras do comércio. Um dos dois quartos serve de escritório.',fotos:['fachada','sala','cozinha','quarto','quarto2','banheiro']},
{id:'torre-goiania-go',titulo:'Torre no Setor Bueno',tipo:'Apartamento',fin:'venda',bairro:'Setor Bueno',cidade:'Goiânia',uf:'GO',preco:2350000,area:210,quartos:3,vagas:3,pet:true,varanda:true,sol:'manha',vista:'Vista da cidade',desc:'Andar alto com suítes amplas, cozinha integrada e varanda gourmet com churrasqueira. Vista aberta para a cidade e céu azul do cerrado.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'apto-praia-do-canto-es',titulo:'2 quartos na Praia do Canto',tipo:'Apartamento',fin:'aluguel',bairro:'Praia do Canto',cidade:'Vitória',uf:'ES',preco:3200,area:71,quartos:2,vagas:1,pet:true,varanda:true,sol:'manha',vista:'',desc:'Apartamento claro, a poucas quadras da praia. Sala com porta para a varanda, cozinha integrada e quartos com ar-condicionado.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'apto-asa-sul-df',titulo:'2 quartos na Asa Sul',tipo:'Apartamento',fin:'venda',bairro:'Asa Sul',cidade:'Brasília',uf:'DF',preco:1150000,area:82,quartos:2,vagas:1,pet:true,varanda:false,sol:'manha',vista:'',desc:'Bloco sobre pilotis na superquadra, piso de taco e janelas voltadas para as árvores. Comércio e escola na própria quadra.',fotos:['fachada','sala','cozinha','quarto','quarto2','banheiro']},
{id:'predio-pinheiros-sp',titulo:'Apartamento em Pinheiros',tipo:'Apartamento',fin:'venda',bairro:'Pinheiros',cidade:'São Paulo',uf:'SP',preco:1850000,area:98,quartos:2,vagas:2,pet:true,varanda:true,sol:'tarde',vista:'',desc:'Andar alto em prédio de concreto claro e brises de madeira. Marcenaria em nogueira, varanda com vista aberta para a cidade ao entardecer.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'casa-jardim-america-go',titulo:'Casa com quintal em Goiânia',tipo:'Casa',fin:'venda',bairro:'Jardim América',cidade:'Goiânia',uf:'GO',preco:900000,area:168,quartos:3,vagas:3,pet:true,varanda:false,sol:'manha',vista:'',desc:'Casa térrea com três quartos, sala ampla, cozinha grande e quintal com churrasqueira. Garagem coberta para dois carros.',fotos:['fachada','sala','cozinha','quarto','quintal','banheiro']},
{id:'predio-botafogo-rj',titulo:'Prédio de tijolo em Botafogo',tipo:'Apartamento',fin:'aluguel',bairro:'Botafogo',cidade:'Rio de Janeiro',uf:'RJ',preco:7500,area:110,quartos:2,vagas:1,pet:true,varanda:true,sol:'manha',vista:'Vista para o Corcovado',desc:'Prédio dos anos 60 reformado, com tacos de madeira, azulejos antigos e varanda de ferro com vista para as árvores e o Corcovado.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'apto-barra-ba',titulo:'3 quartos na Barra',tipo:'Apartamento',fin:'venda',bairro:'Barra',cidade:'Salvador',uf:'BA',preco:750000,area:90,quartos:3,vagas:1,pet:true,varanda:true,sol:'dia',vista:'Vista parcial do mar',desc:'Varanda com vista parcial para o mar, sala com ventilador de teto e três quartos. A poucos passos da orla da Barra.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'cobertura-moema-sp',titulo:'Cobertura duplex em Moema',tipo:'Cobertura',fin:'venda',bairro:'Moema',cidade:'São Paulo',uf:'SP',preco:8900000,area:380,quartos:4,vagas:4,pet:true,varanda:true,sol:'tarde',vista:'Vista do Ibirapuera',desc:'Duplex de pé-direito duplo, escada escultural e terraço com piscina de borda infinita. Vista do Ibirapuera ao pôr do sol.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
{id:'apto-tatuape-sp',titulo:'2 quartos no Tatuapé',tipo:'Apartamento',fin:'venda',bairro:'Tatuapé',cidade:'São Paulo',uf:'SP',preco:540000,area:58,quartos:2,vagas:1,pet:true,varanda:false,sol:'tarde',vista:'',desc:'Apartamento em prédio com portaria, sala para dois ambientes e área de serviço separada. Perto do metrô e do comércio do Tatuapé.',fotos:['fachada','sala','cozinha','quarto','servico','banheiro']},
{id:'apto-tijuca-rj',titulo:'2 quartos na Tijuca',tipo:'Apartamento',fin:'aluguel',bairro:'Tijuca',cidade:'Rio de Janeiro',uf:'RJ',preco:2700,area:70,quartos:2,vagas:0,pet:false,varanda:true,sol:'manha',vista:'',desc:'Apartamento em prédio antigo, com piso de taco e varanda. Rua arborizada, perto do metrô e do comércio da Tijuca.',fotos:['fachada','sala','cozinha','quarto','varanda','banheiro']},
/* --- os 10 que eram da vitrine do proprietário --- */
{id:'apto-alto-da-lapa',titulo:'Apartamento Alto da Lapa',tipo:'Apartamento',fin:'venda',bairro:'Alto da Lapa',cidade:'São Paulo',uf:'SP',preco:980000,area:84,quartos:3,suites:1,vagas:2,desc:'Apartamento com varanda e vista aberta, em rua arborizada e tranquila, perto de tudo.',destaques:['Varanda gourmet', 'Cozinha integrada', 'Lazer completo no condomínio'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'casa-jardim-das-figueiras',titulo:'Casa Jardim das Figueiras',tipo:'Casa',fin:'venda',bairro:'Barão Geraldo',cidade:'Campinas',uf:'SP',preco:1850000,area:320,quartos:4,suites:3,vagas:4,desc:'Casa térrea com jardim, piscina e luz natural em todos os ambientes.',destaques:['Piscina e jardim', 'Churrasqueira', 'Escritório com vista'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'cobertura-jurere',titulo:'Cobertura Jurerê',tipo:'Cobertura',fin:'venda',bairro:'Jurerê',cidade:'Florianópolis',uf:'SC',preco:4200000,area:260,quartos:4,suites:4,vagas:3,desc:'Cobertura duplex com terraço, vista para o mar e acabamento em madeira.',destaques:['Terraço com vista', 'Duplex', 'Piscina privativa'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'casa-alphaville',titulo:'Casa Alphaville',tipo:'Casa',fin:'venda',bairro:'Alphaville',cidade:'Barueri',uf:'SP',preco:3600000,area:450,quartos:5,suites:5,vagas:6,desc:'Casa em condomínio fechado, com projeto contemporâneo e amplo espaço de lazer.',destaques:['Condomínio fechado', 'Suíte master', 'Espaço gourmet'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'apto-ipanema',titulo:'Apartamento Ipanema',tipo:'Apartamento',fin:'venda',bairro:'Ipanema',cidade:'Rio de Janeiro',uf:'RJ',preco:2750000,area:120,quartos:3,suites:2,vagas:1,desc:'Apartamento reformado a poucos passos da praia, com varanda e luz da tarde.',destaques:['A poucos passos da praia', 'Reformado', 'Varanda'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'terreno-campos-do-jordao',titulo:'Terreno Campos do Jordão',tipo:'Terreno',fin:'venda',bairro:'Capivari',cidade:'Campos do Jordão',uf:'SP',preco:780000,area:1200,quartos:0,suites:0,vagas:0,desc:'Terreno amplo e plano, com uma pequena construção de apoio e vista para as montanhas.',destaques:['Vista para as montanhas', 'Terreno plano', 'Construção de apoio'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'studio-pinheiros',titulo:'Studio Pinheiros',tipo:'Studio',fin:'venda',bairro:'Pinheiros',cidade:'São Paulo',uf:'SP',preco:520000,area:38,quartos:1,suites:0,vagas:1,desc:'Studio compacto e bem resolvido, perto de metrô, cafés e áreas verdes.',destaques:['Perto do metrô', 'Bem iluminado', 'Mobiliado'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'casa-serra-teresopolis',titulo:'Casa da Serra',tipo:'Casa',fin:'venda',bairro:'Granja Guarani',cidade:'Teresópolis',uf:'RJ',preco:1450000,area:280,quartos:4,suites:2,vagas:3,desc:'Casa de campo na serra, com lareira, varanda e vista para as montanhas.',destaques:['Lareira', 'Varanda com vista', 'Jardim amplo'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'apto-batel',titulo:'Apartamento Batel',tipo:'Apartamento',fin:'venda',bairro:'Batel',cidade:'Curitiba',uf:'PR',preco:1320000,area:96,quartos:3,suites:1,vagas:2,desc:'Apartamento de alto padrão em bairro nobre, com ótima planta e áreas de lazer.',destaques:['Planta funcional', 'Bairro nobre', 'Lazer completo'],fotos:['foto-1', 'foto-2', 'foto-3']},
{id:'loft-savassi',titulo:'Loft Savassi',tipo:'Loft',fin:'venda',bairro:'Savassi',cidade:'Belo Horizonte',uf:'MG',preco:890000,area:72,quartos:1,suites:1,vagas:1,desc:'Loft com pé-direito duplo, grande janela e acabamento sóbrio, no coração da Savassi.',destaques:['Pé-direito duplo', 'Grande janela', 'Localização central'],fotos:['foto-1', 'foto-2', 'foto-3']},
];
/* CAMPOS DE REFINO DA BUSCA (02/12/2026, ajustes da reunião de 23/11): suites, banheiros, lazer (condomínio com área
   de lazer), piscina, andar (0 = térreo ou casa; null = terreno) e cond (itens do condomínio: academia, churrasqueira,
   elevador, playground, portaria, salao). ILUSTRATIVOS como o resto da base, escolhidos para combinar com a descrição
   de cada imóvel. Ficam num bloco separado para não mexer nas linhas acima; quando o CRM entrar, vêm de lá.
   Só onde o imóvel já tinha "suites", o valor de cima vale. */
{const R={
'casa-concreto-sp':{suites:2,banheiros:5,lazer:false,piscina:false,andar:0,cond:['churrasqueira']},
'apto-savassi-mg':{suites:1,banheiros:2,lazer:false,piscina:false,andar:4,cond:['elevador','portaria']},
'predio-ipanema-rj':{suites:2,banheiros:3,lazer:false,piscina:false,andar:7,cond:['elevador','portaria']},
'torre-goiania-go':{suites:3,banheiros:4,lazer:true,piscina:true,andar:18,cond:['academia','churrasqueira','elevador','playground','portaria','salao']},
'apto-asa-sul-df':{suites:0,banheiros:1,lazer:false,piscina:false,andar:3,cond:['elevador']},
'predio-pinheiros-sp':{suites:1,banheiros:2,lazer:true,piscina:true,andar:12,cond:['academia','elevador','portaria','salao']},
'casa-jardim-america-go':{suites:1,banheiros:2,lazer:false,piscina:false,andar:0,cond:['churrasqueira']},
'apto-barra-ba':{suites:1,banheiros:2,lazer:true,piscina:false,andar:6,cond:['elevador','playground','portaria','salao']},
'cobertura-moema-sp':{suites:4,banheiros:6,lazer:true,piscina:true,andar:20,cond:['academia','churrasqueira','elevador','portaria','salao']},
'apto-tatuape-sp':{suites:0,banheiros:1,lazer:true,piscina:true,andar:9,cond:['academia','churrasqueira','elevador','playground','portaria','salao']},
'apto-alto-da-lapa':{banheiros:2,lazer:true,piscina:true,andar:8,cond:['academia','churrasqueira','elevador','playground','portaria','salao']},
'casa-jardim-das-figueiras':{banheiros:4,lazer:false,piscina:true,andar:0,cond:['churrasqueira']},
'cobertura-jurere':{banheiros:5,lazer:false,piscina:true,andar:4,cond:['churrasqueira','elevador','portaria']},
'casa-alphaville':{banheiros:7,lazer:true,piscina:true,andar:0,cond:['academia','churrasqueira','playground','portaria','salao']},
'apto-ipanema':{banheiros:3,lazer:false,piscina:false,andar:5,cond:['elevador','portaria']},
'terreno-campos-do-jordao':{banheiros:0,lazer:false,piscina:false,andar:null,cond:[]},
'studio-pinheiros':{banheiros:1,lazer:true,piscina:false,andar:10,cond:['academia','elevador','portaria']},
'casa-serra-teresopolis':{banheiros:3,lazer:false,piscina:false,andar:0,cond:['churrasqueira']},
'apto-batel':{banheiros:2,lazer:true,piscina:true,andar:11,cond:['academia','churrasqueira','elevador','playground','portaria','salao']},
'loft-savassi':{banheiros:1,lazer:false,piscina:false,andar:3,cond:['elevador','portaria']}};
window.SELLPRIME_BASE.forEach(i=>{const x=R[i.id];if(!x)return;Object.keys(x).forEach(k=>{if(i[k]===undefined)i[k]=x[k]})})}

/* ITENS DO IMÓVEL E DO CONDOMÍNIO (03/12/2026, pedido do Iago: lista completa com ícones, como ZAP e MySide).
   ILUSTRATIVOS como o resto desta base, escritos para combinar com a descrição e as fotos de cada um.
   im: itens do próprio imóvel; cond: o que o condomínio oferece (vazio = casa de rua, sem condomínio).
   Os nomes e ícones de cada chave ficam em imovel.js (ITENS). Vista sai do campo da base. "Sol" não entra mais (03/12/2026); no lugar, cada imóvel que tinha sol ganhou um item comum em anúncio (lavabo, aquecimento a gás, piso de madeira, marcenaria, garagem coberta). */
window.SELLPRIME_ITENS={
'casa-concreto-sp':{im:['lavabo','jardim','varanda','cozinha_int','closet','churrasqueira','ar'],cond:[]},
'apto-savassi-mg':{im:['aquecimento','armarios','servico'],cond:['portaria','elevador','salao']},
'predio-ipanema-rj':{im:['lavabo','varanda','armarios','servico','ar'],cond:['portaria','elevador']},
'torre-goiania-go':{im:['lavabo','gourmet','churrasqueira','cozinha_int','closet','ar'],cond:['portaria','elevador','piscina','academia','salao','playground']},
'apto-asa-sul-df':{im:['madeira','armarios','servico'],cond:['portaria','elevador']},
'predio-pinheiros-sp':{im:['marcenaria','varanda','armarios','cozinha_int','ar'],cond:['portaria','elevador','academia','bicicletario']},
'casa-jardim-america-go':{im:['garagem','quintal','churrasqueira','servico','armarios'],cond:[]},
'apto-barra-ba':{im:['aquecimento','varanda','servico','armarios'],cond:['portaria','elevador']},
'cobertura-moema-sp':{im:['lavabo','terraco','piscina_priv','pe_direito','closet','gourmet','ar'],cond:['portaria','elevador','academia','seguranca']},
'apto-tatuape-sp':{im:['aquecimento','servico','armarios'],cond:['portaria','elevador','salao','playground']},
'apto-alto-da-lapa':{im:['gourmet','cozinha_int','varanda'],cond:['portaria','elevador','piscina','academia','salao','playground','pet']},
'casa-jardim-das-figueiras':{im:['piscina_priv','jardim','churrasqueira','escritorio'],cond:[]},
'cobertura-jurere':{im:['terraco','piscina_priv','closet','ar'],cond:['portaria','elevador']},
'casa-alphaville':{im:['closet','gourmet','piscina_priv','jardim','escritorio'],cond:['seguranca','portaria','quadra','academia','playground','salao']},
'apto-ipanema':{im:['varanda','armarios','ar'],cond:['portaria','elevador']},
'terreno-campos-do-jordao':{im:['plano','apoio'],cond:[]},
'studio-pinheiros':{im:['mobiliado','ar'],cond:['portaria','elevador','academia','bicicletario']},
'casa-serra-teresopolis':{im:['lareira','varanda','jardim','churrasqueira'],cond:[]},
'apto-batel':{im:['armarios','servico','gourmet'],cond:['portaria','elevador','piscina','academia','salao','playground']},
'loft-savassi':{im:['pe_direito','cozinha_int','ar'],cond:['portaria','elevador']}
};
