(()=>{
// Página de criar conta. PROVISÓRIO até a plataforma do Pedro Paulo ser ligada:
// valida os campos e mostra um aviso, sem enviar nada para lugar nenhum.
const form=document.getElementById('cad-form');
if(!form)return;
const aviso=document.getElementById('cad-aviso');
const AVISO='A plataforma está em fase final de preparação. Em breve o cadastro e o login ficam disponíveis por aqui.';

// modo "entrar" (cadastro.html?modo=entrar) troca os textos da mesma página
const entrar=new URLSearchParams(location.search).get('modo')==='entrar';
// perfil (cadastro.html?perfil=comprador|proprietario|corretor|escolher; sem nada = corretor): muda a foto, a frase de apoio e
// a linha "Perfil: ...". "escolher" mostra os três perfis no lugar do formulário. O link de troca entrar/criar conta mantém o perfil.
const perfil=document.documentElement.dataset.perfil,prop=perfil!=='corretor';
const NOME={comprador:'Sou comprador',proprietario:'Sou proprietário',corretor:'Sou corretor'};
// frase de apoio de "Criar conta", por perfil (a do corretor é a que já está no HTML). Textos a confirmar com o Iago.
const APOIO={comprador:'Guarde seus favoritos e receba alertas dos imóveis que você procura.',
  proprietario:'Anuncie o seu imóvel e acompanhe cada etapa da venda.',
  escolher:'Como você usa a SellPrime? Escolha o seu perfil.'};
const sub=document.getElementById('cad-sub');
if(APOIO[perfil]){sub.dataset.cadastro=APOIO[perfil];sub.textContent=APOIO[perfil];if(perfil==='escolher')sub.dataset.entrar=APOIO.escolher}
if(perfil==='escolher'){if(entrar)document.querySelectorAll('#cad-perfis a').forEach(a=>a.href+='&modo=entrar')}
else{const l=document.getElementById('cad-perfil');
  l.innerHTML='Perfil: <b>'+NOME[perfil]+'</b>. <a href="cadastro.html?perfil=escolher'+(entrar?'&modo=entrar':'')+'">Trocar</a>';l.hidden=false}
if(prop&&!entrar)document.getElementById('cad-troca').href='cadastro.html?modo=entrar&perfil='+perfil;
if(entrar){
  document.querySelectorAll('[data-entrar]').forEach(el=>{
    const alvo=el.matches('.cad__troca')?el.querySelector('span'):el;
    alvo.textContent=el.dataset.entrar});
  document.getElementById('cad-troca').href='cadastro.html'+(prop?'?perfil='+perfil:'');
  document.getElementById('c-senha').setAttribute('autocomplete','current-password');
  document.title='Entrar | SellPrime';
}

// mostrar e esconder a senha
const olho=form.querySelector('.cad__olho'),senha=document.getElementById('c-senha');
olho.addEventListener('click',()=>{
  const ver=senha.type==='password';
  senha.type=ver?'text':'password';
  olho.setAttribute('aria-pressed',ver);
  olho.setAttribute('aria-label',ver?'Esconder senha':'Mostrar senha')});

const regras={
  'c-email':[v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),'Informe um e-mail válido.'],
  'c-senha':[v=>v.length>=8,'A senha precisa ter pelo menos 8 caracteres.']
};
function validar(id){
  const el=document.getElementById(id),[ok,msg]=regras[id],erro=form.querySelector('[data-erro-de="'+id+'"]'),bom=ok(el.value);
  el.setAttribute('aria-invalid',bom?'false':'true');erro.textContent=bom?'':msg;return bom}
Object.keys(regras).forEach(id=>document.getElementById(id).addEventListener('blur',e=>{if(e.target.value)validar(id)}));

// aceite da Política de privacidade: só ao criar conta (ao entrar, a caixa some)
const aceite=document.getElementById('c-aceite'),aceiteErro=form.querySelector('[data-erro-de="c-aceite"]');
if(entrar){aceite.closest('.aceite').hidden=true;aceite.required=false}
const aceitou=()=>{if(entrar)return true;aceite.setAttribute('aria-invalid',aceite.checked?'false':'true');aceiteErro.textContent=aceite.checked?'':'Marque para continuar.';return aceite.checked};
aceite.addEventListener('change',aceitou);
function avisar(){aviso.textContent=AVISO;aviso.hidden=false}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const ok=Object.keys(regras).map(validar).concat(aceitou()).every(Boolean);
  if(!ok){form.querySelector('[aria-invalid=true]').focus();return}
  avisar()});
document.querySelectorAll('[data-provedor]').forEach(b=>b.addEventListener('click',avisar));
})();
