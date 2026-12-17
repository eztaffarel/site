// Catálogo da encosta.aê + sacolinha + pedido pelo WhatsApp
(function(){
const ZAP="5551997401410";
const SB_URL="https://bdwtmnikoykktuxsyxds.supabase.co";
const SB_KEY="sb_publishable_hppgVwOpfdgJN5CtwFPaig_u7C6F9dd";
const F="img/placas/", C="img/cat/";

// [id, nome, preço "a partir de", foto, foto do catálogo (menor)?]
const SECOES=[
 {id:"google",nome:"Google",emoji:"⭐",capa:F+"g-premium-par.jpg",txt:"Mais avaliações 5 estrelas sem o cliente precisar procurar o seu perfil.",grupos:[
  {nome:"Em pé, pra balcão · 3D premium",txt:"O G em relevo, firme no balcão do caixa.",itens:[
   ["gp_preta","Google 3D · Preta",92,F+"g-premium-preta.jpg"],
   ["gp_branca","Google 3D · Branca",92,F+"g-premium-branca.jpg"],]},
  {nome:"Deitada, pra mesa · acrílico",txt:"Fica na mesa ou no balcão, com NFC e, em vários modelos, QR Code.",itens:[
   ["m_nfc_preta_deixe","Deixe sua avaliação · Preta",80,F+"g-deixe-preta.jpg"],
   ["m_nfc_branca_deixe","Deixe sua avaliação · Branca",80,F+"g-deixe-branca.jpg"],
   ["m_google_preta","Avalie nossa empresa · Preta",80,F+"g-avalie-preta.jpg"],
   ["m_google_branca","Avalie nossa empresa · Branca",80,F+"g-avalie-branca.jpg"],
   ["m_qr_preta","Sua opinião no Google · Preta",80,F+"g-opiniao-preta.jpg"],
   ["m_qr_azul","Sua opinião no Google · Azul",80,F+"g-opiniao-azul.jpg"],
   ["m_qr_rainbow","Nos avalie · Borda colorida",80,F+"g-nosavalie-branca.jpg"]]},
  {nome:"Em pé, com NFC + QR Code",txt:"Display em pé com as duas formas de acesso.",itens:[
   ["cl_preta_qr","Nos avalie no Google · Preta",85,F+"g-classica-preta.jpg"],]},
  {nome:"De parede",txt:"Pra fixar na parede, perto da saída ou do caixa.",itens:[]},
  {nome:"Vale Ouro",txt:"A linha temática Vale Ouro, em placa e em cesta.",itens:[
   ["vo_placa","Vale Ouro · Placa NFC + QR",80,F+"g-valeouro.jpg"],]}
 ]},
 {id:"instagram",nome:"Instagram",emoji:"📸",capa:F+"ig-siga-par.jpg",txt:"Um toque e o cliente já está no seu perfil pra seguir.",grupos:[
  {nome:"Em pé · 3D premium",itens:[
   ["ig_preta","Instagram 3D · Preta",92,F+"ig-premium-preta.jpg"],
   ["ig_branca","Instagram 3D · Branca",92,F+"ig-premium-branca.jpg"]]},
  {nome:"Deitada · acrílico NFC + QR Code",itens:[
   ["ig_nfcqr","Siga no Instagram · Escura",80,F+"ig-siga-escura.jpg"],
   ["ig_siga","Siga nosso Instagram · Branca",80,F+"ig-siga-branca.jpg"]]},
  {nome:"Chaveiro",itens:[]}
 ]},
 {id:"wifi",nome:"Wi-Fi",emoji:"📶",capa:F+"wifi-premium-preta.jpg",txt:"O cliente conecta no seu Wi-Fi sem pedir a senha.",grupos:[
  {itens:[
   ["wf_preta","Wi-Fi 3D · Preta (em pé)",85,F+"wifi-premium-preta.jpg"],
   ["sg_wifi","Conecte-se ao Wi-Fi · Acrílico",80,F+"wifi-conecte.jpg"]]}
 ]},
 {id:"pix",nome:"Pix",emoji:"💸",txt:"Abre o seu Pix sem o cliente digitar a chave.",grupos:[
  {itens:[]}
 ]},
 {id:"whatsapp",nome:"WhatsApp",emoji:"💬",txt:"O cliente chama o seu negócio direto, sem salvar o número.",grupos:[
  {itens:[]}
 ]},
 {id:"3em1",nome:"3 em 1",emoji:"✨",txt:"Pix, Instagram e Google na mesma plaquinha.",grupos:[
  {itens:[]}
 ]},
 {id:"personalizada",nome:"Com a sua logo",emoji:"🎨",capa:F+"pers-par.jpg",txt:"A gente cria a arte com a identidade do seu negócio e te mostra antes de produzir.",grupos:[
  {itens:[
   ["pers","Placa personalizada com a sua logo",145,F+"pers-par.jpg"]]}
 ]},
 {id:"outros",nome:"Outros",emoji:"🚗",txt:"Modelos pra segmentos específicos.",grupos:[
  {itens:[]}
 ]}
];

// só fotos reais: tira os itens que eram imagem do catálogo e as seções que ficarem vazias
SECOES.forEach(s=>{s.grupos.forEach(g=>g.itens=g.itens.filter(i=>!i[4]));s.grupos=s.grupos.filter(g=>g.itens.length)});
for(let i=SECOES.length-1;i>=0;i--)if(!SECOES[i].grupos.length)SECOES.splice(i,1);
const PROD={};SECOES.forEach(s=>s.grupos.forEach(g=>g.itens.forEach(i=>PROD[i[0]]={id:i[0],nome:i[1],preco:i[2],img:i[3],cat:!!i[4],secao:s.nome})));
const brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=s=>document.querySelector(s);

let sacola={};
try{sacola=JSON.parse(localStorage.getItem("encosta_sacola")||"{}")||{}}catch(e){sacola={}}
Object.keys(sacola).forEach(k=>{if(!PROD[k]||!(sacola[k]>0))delete sacola[k]});
const salvar=()=>{try{localStorage.setItem("encosta_sacola",JSON.stringify(sacola))}catch(e){}};
const qtd=()=>Object.values(sacola).reduce((a,b)=>a+b,0);
const total=()=>Object.entries(sacola).reduce((a,[k,q])=>a+PROD[k].preco*q,0);

// ---------- catálogo ----------
function card(p){
  const q=sacola[p.id]||0;
  return `<article class="prod sobe" data-id="${p.id}">
    <div class="foto${p.cat?" cat":""}"><img src="${p.img}" alt="${esc(p.nome)}" loading="lazy"></div>
    <h4>${esc(p.nome)}</h4>
    <div class="preco"><small>a partir de</small> ${brl(p.preco)}</div>
    <div class="ctl">${q?`<div class="passo-q"><button type="button" data-menos="${p.id}" aria-label="Tirar um">−</button><span>${q}</span><button type="button" data-mais="${p.id}" aria-label="Colocar mais um">+</button></div>`
      :`<button type="button" class="btn-add" data-mais="${p.id}">Adicionar</button>`}</div>
  </article>`;
}
function catalogo(){
  $("#chips").innerHTML=SECOES.map(s=>`<a href="#${s.id}">${s.emoji} ${esc(s.nome)}</a>`).join("")+`<a href="#tambem">➕ Outros modelos</a>`;
  $("#catalogo").innerHTML=SECOES.map(s=>`<section class="secao" id="${s.id}">
    <div class="secao-topo">
      <div><h2>${s.emoji} ${esc(s.nome)}</h2><p>${esc(s.txt)}</p></div>
      ${s.capa?`<img class="capa" src="${s.capa}" alt="" loading="lazy" aria-hidden="true">`:""}
    </div>
    ${s.grupos.map(g=>`${g.nome?`<h3 class="grupo">${esc(g.nome)}</h3>${g.txt?`<p class="grupo-txt">${esc(g.txt)}</p>`:""}`:""}
      <div class="prods">${g.itens.map(i=>card(PROD[i[0]])).join("")}</div>`).join("")}
  </section>`).join("");
  document.querySelectorAll("#catalogo .sobe").forEach(e=>e.classList.add("ok"));
}
function atualizaCard(id){
  const el=document.querySelector(`.prod[data-id="${id}"]`);if(!el)return;
  const tmp=document.createElement("div");tmp.innerHTML=card(PROD[id]);
  el.querySelector(".ctl").replaceWith(tmp.querySelector(".ctl"));
}
function muda(id,d){
  sacola[id]=Math.max(0,Math.min(99,(sacola[id]||0)+d));if(!sacola[id])delete sacola[id];
  salvar();atualizaCard(id);barra();if($("#gaveta").classList.contains("aberta"))listaSacola();
  if(d>0){const b=$("#bolsa");b.classList.remove("pula");void b.offsetWidth;b.classList.add("pula")}
}

// ---------- sacolinha ----------
function barra(){
  const n=qtd();const b=$("#bolsa");
  b.hidden=!n;$("#bolsa-n").textContent=n;$("#bolsa-t").textContent=brl(total());
  $("#bolsa-lbl").textContent=n===1?"1 plaquinha":n+" plaquinhas";
}
function listaSacola(){
  const ids=Object.keys(sacola);
  $("#lista").innerHTML=ids.length?ids.map(k=>{const p=PROD[k],q=sacola[k];return`<div class="linha">
    <img src="${p.img}" alt="">
    <div class="info"><b>${esc(p.nome)}</b><small>a partir de ${brl(p.preco)} cada</small></div>
    <div class="passo-q mini"><button type="button" data-menos="${k}" aria-label="Tirar um">−</button><span>${q}</span><button type="button" data-mais="${k}" aria-label="Colocar mais um">+</button></div>
  </div>`}).join(""):`<p class="vazia">Sua sacolinha está vazia. Escolha as plaquinhas no catálogo 😉</p>`;
  $("#tot").textContent=brl(total());
  $("#volume").hidden=qtd()<10;
  $("#form-pedido").hidden=!ids.length;
}
function abre(){listaSacola();$("#gaveta").classList.add("aberta");$("#gaveta").setAttribute("aria-hidden","false");document.body.classList.add("trava");setTimeout(()=>$("#fechar").focus(),50)}
function fecha(){$("#gaveta").classList.remove("aberta");$("#gaveta").setAttribute("aria-hidden","true");document.body.classList.remove("trava");$("#bolsa").focus()}

// ---------- envio ----------
function mascaraZap(v){
  const d=v.replace(/\D/g,"").slice(0,11);
  if(d.length<3)return d;if(d.length<7)return`(${d.slice(0,2)}) ${d.slice(2)}`;
  return`(${d.slice(0,2)}) ${d.slice(2,d.length-4)}-${d.slice(-4)}`;
}
async function gravar(dados){
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),4000);
  try{
    const r=await fetch(SB_URL+"/rest/v1/pedidos_site",{method:"POST",signal:ctl.signal,headers:{apikey:SB_KEY,Authorization:"Bearer "+SB_KEY,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(dados)});
    return r.ok;
  }catch(e){return false}finally{clearTimeout(t)}
}
async function enviar(ev){
  ev.preventDefault();
  const f=ev.target;const v=n=>f.elements[n].value.trim();
  const erro=$("#erro");erro.textContent="";
  const zap=v("whatsapp").replace(/\D/g,"");
  if(v("nome").length<2){erro.textContent="Coloca o seu nome, por favor.";f.elements.nome.focus();return}
  if(zap.length<10){erro.textContent="Confere o WhatsApp com DDD.";f.elements.whatsapp.focus();return}
  if(v("email")&&!/^\S+@\S+\.\S+$/.test(v("email"))){erro.textContent="Esse e-mail parece incompleto.";f.elements.email.focus();return}
  if(!v("cidade")){erro.textContent="Coloca a sua cidade (e o endereço, se já quiser).";f.elements.cidade.focus();return}
  if(!f.elements.ok.checked){erro.textContent="Marca a caixinha pra gente poder te chamar no WhatsApp.";return}
  const itens=Object.entries(sacola).map(([k,q])=>({id:k,nome:PROD[k].nome,qtd:q,preco_base:PROD[k].preco}));
  const btn=f.querySelector("button[type=submit]");btn.disabled=true;btn.textContent="Enviando…";
  await gravar({nome:v("nome").slice(0,120),whatsapp:zap,email:v("email").slice(0,160)||null,cidade:v("cidade").slice(0,200),negocio:v("negocio").slice(0,160)||null,obs:v("obs").slice(0,1000)||null,itens,total_estimado:total()});
  const linhas=itens.map(i=>`• ${i.qtd}x ${i.nome} (a partir de ${brl(i.preco_base)})`).join("\n");
  const txt=`Oi! Vim pelo site da encosta.aê e quero fazer um pedido 😊\n\n${linhas}\n\nTotal estimado: a partir de ${brl(total())}\n\nNome: ${v("nome")}`+
    (v("negocio")?`\nNegócio: ${v("negocio")}`:"")+`\nCidade/endereço: ${v("cidade")}`+(v("email")?`\nE-mail: ${v("email")}`:"")+(v("obs")?`\nObs.: ${v("obs")}`:"")+
    `\n\nPode me confirmar disponibilidade, prazo e frete?`;
  sacola={};salvar();barra();listaSacola();f.reset();btn.disabled=false;btn.textContent="Enviar pedido no WhatsApp";
  $("#feito").hidden=false;
  location.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(txt)}`;
}

// ---------- eventos ----------
document.addEventListener("click",e=>{
  const m=e.target.closest("[data-mais]"),n=e.target.closest("[data-menos]");
  if(m){muda(m.dataset.mais,1);return}
  if(n){muda(n.dataset.menos,-1);return}
  if(e.target.closest("#bolsa"))abre();
  if(e.target.closest("#fechar")||e.target.id==="gaveta")fecha();
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#gaveta").classList.contains("aberta"))fecha()});
$("#form-pedido").addEventListener("submit",enviar);
$("#form-pedido").addEventListener("input",()=>{$("#erro").textContent=""});
$("#f-zap").addEventListener("input",e=>{e.target.value=mascaraZap(e.target.value)});

catalogo();barra();
})();
