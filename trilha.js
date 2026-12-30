/* AGENTE 2: moldura do idioma (topo, painel de idiomas, menu de baixo) e trilha. Vem antes do app.js no index.html; so usa o que e dele dentro das funcoes.
   tela='idioma' + aba: licoes (trilha), praticar, frases, revisar. tela='casa' so na primeira vez, sem idioma escolhido. */
const TR=(d,cl='ic')=>`<svg class="${cl}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const CADEADO=TR('<rect x="6" y="11" width="12" height="8.500" rx="1.500"/><path d="M8.500 11V8.500a3.500 3.500 0 0 1 7 0V11"/>'),VISTO=TR('<path d="M6 12.500l4 4 8-9"/>');
const MENU=[['licoes','Trilha','<path d="M7 21V9l10-5v13"/><circle cx="7" cy="9" r="2.600"/><circle cx="17" cy="17" r="2.600"/>'],['praticar','Praticar','<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8.500 10.500h7"/>'],
['poliglota','Poliglota','<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>'],['frases','Frases','<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M9 9h6M9 13h6"/>'],['revisar','Revisar','<path d="M19 12a7 7 0 1 1-2-5l2 2"/><path d="M19 4v5h-5"/>']];
const ALBUNS=['Primeira viagem','Dia a dia','Contar e resolver','Conversa de verdade'];
let painel=false,trOlho=null;
const temMeta=()=>typeof metaHTML=='function'&&ob(S.m),nova=()=>!!(A&&A.nova&&A.nova());
/* AVANCO (a prova de pular, guardada no meio, nao abre a estacao): abre a estacao que ja tem alguma coisa feita, a que vem depois de um carimbo e tudo que ficou atras da vez (quem pulou de tema) */
function aberta(u,g=guardadaAqui()){if(!u||feitas(u)||feito(L.id,u-1)||(g&&g.lic.u==u&&!S.a.pula))return true;const v=temaP(L.id);return v<0||u<=v}
/* licao i do tema: abre depois da anterior. O que ja foi feito continua aberto */
const licaoAberta=(u,i)=>{const p=prog(L.id,u).l;return !i||!!p[i]||!!p[i-1]};
/* licao guardada, so se for do idioma aberto */
function guardadaAqui(){const g=guardada();return g&&g.l==L?g:null}
function vaiPara(a){aba=a;busca='';painel=false;idioma();scrollTo(0,0)}
/* entrada do app: ultimo idioma; sem ele, o primeiro que tem progresso; sem nada, a escolha */
function casa(){guardada();const l=IDIOMAS.find(x=>x.id==S.u)||IDIOMAS.find(x=>carimbos(x.id)||comecou1(x.id));aba='licoes';painel=false;if(l){abreL(l.id);idioma();scrollTo(0,0);return}
 tela='casa';L=null;tema0();app.innerHTML=`<section class="tr-prim"><div class="marca"><img src="logo.png" alt=""><b>GuFala</b></div><h1>Qual idioma tu quer aprender primeiro?</h1><p>Dá pra trocar ou somar outro quando quiser.</p>${painelHTML()}</section>`;ligaPainel()}
const comecou1=l=>UNIDADES.some((_,u)=>prog(l,u).l.includes(1));
function painelHTML(){const n=UNIDADES.length,m=temMeta()&&S.m.g;
 return `<div class="tr-idis">${IDIOMAS.map(l=>{const c=carimbos(l.id),on=l==L;return `<button class="capa l-${l.id}${on?' on':''}" data-l="${l.id}"${on?' aria-current="true"':''}>${emblema(l.id)}<b>${l.nome}</b><span>${c||comecou1(l.id)?`${c} de ${n}`:'Começar'}</span><i class="tr-fio"><i style="width:${c/n*100}%"></i></i></button>`}).join('')}</div>
<div class="tr-ops">${L&&temMeta()?`<button id="mt">Meta do dia<span>${m?m+' minutos':'Sem meta'}</span></button>`:''}<button id="tm">Aparência<span>${{c:'Claro',e:'Escuro'}[S.t]||'Igual ao celular'}</span></button>${nova()?'<button id="nv">Atualizar o app<span>Versão nova</span></button>':''}</div>`}
function ligaPainel(){app.querySelectorAll('.capa').forEach(b=>b.onclick=uma(()=>{abreL(b.dataset.l);vaiPara('licoes')}));$('#tm').onclick=aparencia;if($('#mt'))$('#mt').onclick=meta;if($('#nv'))$('#nv').onclick=()=>A.atualizar()}
function abrePainel(v){painel=v;const p=$('.tr-pn'),b=$('#lg');if(b)b.setAttribute('aria-expanded',v);if(!v){if(p)p.remove();return}
 const d=document.createElement('div');d.className='tr-pn';d.innerHTML=`<div class="tr-pa">${painelHTML()}</div>`;d.onclick=e=>{if(e.target==d)abrePainel(false)};$('.tr-topo').after(d);ligaPainel()}
/* a folha da meta e do poliglota.js; depois da escolha o topo mostra o numero novo */
function meta(){abreMeta();folha.querySelectorAll('.mt-op').forEach(b=>b.addEventListener('click',()=>{if(tela=='idioma')redesenha()}))}
function redesenha(){const y=scrollY;if(tela=='casa')casa();else if(tela=='idioma')idioma(1);else return;scrollTo(0,y)}
function topoHTML(){const d=seguidos(),m=temMeta()&&S.m.g;
 return `<header class="tr-topo"><button id="lg" aria-expanded="${painel}" aria-label="${L.nome}. Trocar de idioma">${emblema(L.id)}<b>${L.nome}</b>${icone('segue')}${nova()?'<i class="tr-nova"></i>':''}</button>${d?`<span class="tr-dias" role="img" aria-label="${d} ${d==1?'dia seguido':'dias seguidos'}">${icone('calendario')}<b>${d}</b><small>${d==1?'dia':'dias'}</small></span>`:''}${m?`<button id="mtt" aria-label="Meta do dia: ${mtMin(mtSeg())} de ${m} minutos">${icone(mtMin(mtSeg())>=m?'certo':'tempo')}<b>${mtMin(mtSeg())} de ${m}</b></button>`:''}</header>`}
const menuHTML=nr=>`<nav class="tr-menu">${MENU.filter(x=>x[0]!='poliglota'||typeof abrePoliglota=='function').map(([k,n,d])=>`<button data-a="${k}"${aba==k?' class="on" aria-current="page"':''}>${TR(d)}<span>${n}</span>${k=='revisar'&&nr?`<em aria-label="${nr} pra revisar">${nr}</em>`:''}</button>`).join('')}</nav>`;
const avisoHTML=()=>temVoz()?'':`<div class="aviso">O celular ainda não tem a voz em ${L.nome.toLowerCase()}. ${A?'<button id="bx">Baixar a voz</button>':''}</div>`;
/* fica=1: redesenha no lugar, sem rolar ate a estacao da vez */
function idioma(fica){tela='idioma';tema0();const r=rever(),pn=painel;
 const c={licoes:trilhaHTML,praticar:praticarHTML,frases:frasesHTML,revisar:()=>revisarHTML(r),poliglota:()=>telaPoliglota()}[aba]();
 app.innerHTML=`${topoHTML()}<div class="tr-corpo">${aba=='licoes'||aba=='poliglota'?'':avisoHTML()}${c}</div>${menuHTML(r.length)}`;
 $('#lg').onclick=()=>abrePainel(!painel);if($('#mtt'))$('#mtt').onclick=meta;if($('#bx'))$('#bx').onclick=()=>A.baixarVoz();
 app.querySelectorAll('.tr-menu button').forEach(b=>b.onclick=uma(()=>vaiPara(b.dataset.a)));
 if(trOlho){trOlho.disconnect();trOlho=null}
 ({licoes:()=>trilhaLiga(fica),praticar:praticarLiga,frases,revisar:revisarLiga,poliglota:()=>ligaPoliglota()})[aba]();if(pn)abrePainel(true)}
/* TRILHA. Estacao k: ok (carimbo), on (cartao aberto), ab (aberta, fora da vez), no (trancada) */
function trilhaHTML(){const g=guardadaAqui(),v=temaP(L.id),gu=g&&g.lic.u>=0?g.lic.u:-1,foco=gu>=0?gu:v;let h='';
 for(let a=0;a*12<UNIDADES.length;a++){const us=UNIDADES.map((_,u)=>u).slice(a*12,a*12+12),f=us.filter(u=>feito(L.id,u)).length;
  h+=`<section class="tr-alb"><h2 class="tr-faixa"><span>Álbum ${a+1}<b>${ALBUNS[a]||''}</b></span><small>${f} de ${us.length}<i> carimbos</i></small></h2><ol>${us.map(u=>estacao(u,u==gu?g:null,u==v||u==gu,u==foco,g)).join('')}</ol></section>`}
 if(v<0)h+=`<section class="tr-fim"${gu<0?' data-foco':''}><span class="tr-capa">${emblema(L.id)}</span><h2>Passaporte completo</h2><p>Tu completou tudo. Tem mais em Praticar e Revisar.</p><button class="bt" id="bi">Praticar</button><button class="bt leve" id="br">Revisar</button></section>`;
 return `<div class="trilha">${h}</div>`}
function estacao(u,g,cartao,foco,ga){const x=UNIDADES[u].nome,n=feitas(u),k=cartao?'on':n>2?'ok':aberta(u,ga)?'ab':'no',no=`<i class="tr-pt">${k=='ok'?VISTO:''}</i>`;
 if(k=='on'){const i=g?g.lic.n:licaoP(L.id,u);
  return `<li class="tr-on"${foco?' data-foco':''}>${no}<div class="tr-lado">${foco?avisoHTML():''}<div class="tr-cartao"><button class="tr-abre" data-u="${u}" aria-label="${x.pt}, ${n} de 3 lições. Ver as lições"><span class="imp">${ilustra(u)}</span><b>${x.pt}</b><span class="tr-qual">Lição ${i+1} de 3: ${LICOES(u)[i]}</span>${tintas(n)}</button><button class="bt" data-vai="${u}"${foco?' id="bi"':''}>${g?'Continuar':n||u?'Seguir':'Começar'}</button></div></div></li>`}
 const s={ok:`<small>${x[L.id]}</small>`,ab:`<small>${n?n+' de 3 lições':'3 lições'}</small>`,no:'<small>3 lições</small>'}[k];
 return `<li class="tr-${k}">${no}<button class="tr-est" data-u="${u}" aria-label="${x.pt}, ${{ok:'completo',ab:n?n+' de 3 lições':'3 lições',no:'trancado'}[k]}"><span class="tr-nm"><b>${x.pt}</b>${s}</span>${k=='ok'?carimbo(u):`<span class="imp${k=='no'?' k0':' k'+n}" data-il="${u}"></span>${k=='no'?CADEADO:''}`}</button></li>`}
function trilhaLiga(fica){app.querySelectorAll('[data-u]').forEach(b=>b.onclick=uma(()=>{const u=+b.dataset.u;aberta(u)?tema(u):trancada(u)}));
 app.querySelectorAll('[data-vai]').forEach(b=>b.onclick=uma(()=>{const u=+b.dataset.vai,g=guardadaAqui();g&&g.lic.u==u?retoma(g):comeca(u,licaoP(L.id,u))}));
 if($('.tr-fim')){$('.tr-fim .bt').onclick=()=>vaiPara('praticar');$('#br').onclick=()=>vaiPara('revisar')}
 /* o desenho so entra quando a estacao chega perto da tela */
 const vs=[...app.querySelectorAll('[data-il]')],poe=e=>{e.innerHTML=ilustra(+e.dataset.il)};
 if(window.IntersectionObserver){trOlho=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){trOlho&&trOlho.unobserve(e.target);poe(e.target)}}),{rootMargin:'500px 0px'});vs.forEach(e=>trOlho.observe(e))}else vs.forEach(poe);
 /* depois de quem chamou rolar pro topo, e antes de a tela aparecer */
 if(!fica)requestAnimationFrame(vaiEstacao)}
/* deixa a estacao da vez visivel, com um pedaco do que ja foi feito acima */
function vaiEstacao(){const e=$('[data-foco]');if(tela!='idioma'||aba!='licoes'||!e)return;const r=e.getBoundingClientRect(),t=$('.tr-topo').offsetHeight+($('.tr-faixa')||e).offsetHeight,h=innerHeight-t-$('.tr-menu').offsetHeight;scrollTo(0,Math.max(0,scrollY+r.top-t-Math.min(120,Math.max(0,h-r.height))))}
/* estacao trancada: quem ja sabe faz a prova. S.k guarda o tema pulado: se passar, a vez vai pra depois dele (temaP) */
function trancada(u){abre(`<div class="id-ft"><span class="selo k0"><span class="imp">${ilustra(u)}</span></span><div><h2>${UNIDADES[u].nome.pt}</h2><p>Abre depois de ${UNIDADES[u-1].nome.pt}.</p></div></div><p class="tr-prova">Com 8 de cada 10 respostas certas de primeira na prova, tu ganha o carimbo e segue daqui.</p><button class="bt" id="pv">Já sei isso. Fazer a prova</button><button class="bt leve" id="fc">Voltar</button>`);
 $('#fc').onclick=fecha;$('#pv').onclick=uma(()=>{if(!ob(S.k))S.k={};S.k[L.id]=u;salva();fecha();comeca(u,2)})}
/* folha do tema aberto */
function tema(u){const P=prog(L.id,u),p=P.l,px=licaoP(L.id,u),g=guardadaAqui(),par=i=>!!g&&g.lic.u==u&&g.lic.n==i;
 abre(`<div class="id-ft"><span class="selo k${feitas(u)}"><span class="imp">${ilustra(u)}</span></span><div><h2>${UNIDADES[u].nome.pt}</h2><p>${px<0?`${P.dt?`Carimbo de ${br(P.dt)}`:'Tema completo'}. Treina de novo quando quiser.`:'Faz as três lições pra ganhar o carimbo.'}</p></div></div>${LICOES(u).map((x,i)=>{const ab=licaoAberta(u,i)||par(i);return `<button class="li lt ${i==px?'vai':''}" data-i="${i}"${ab?'':` disabled aria-label="${x}, abre depois da lição ${i}"`}><i class="id-ti${p[i]?' on':''}" style="--t:var(--i${i+1})"></i><b>${x}</b>${ab?`<span>${par(i)?'Continuar':p[i]?'Repetir':'Começar'}</span>`:CADEADO}</button>`}).join('')}<button class="bt leve" id="jt">Praticar este tema</button>`);
 folha.querySelectorAll('.lt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;fecha();par(i)?retoma(g):comeca(u,i)});$('#jt').onclick=()=>abreJogos(u)}
/* REVISAR: quantos, de onde vem ou quando voltam */
function revisarHTML(r){const nr=r.length,vt=vencidos().length,g=guardadaAqui(),seg=g&&g.lic.u<0,ds=Object.keys(S.r).filter(k=>k.startsWith(L.id+':')&&item(k.split(':')[1])).map(k=>S.r[k][1]).sort();
 const conta=(v,f)=>{const m=new Map();v.forEach(x=>m.set(f(x),(m.get(f(x))||0)+1));return[...m]},rol=(t,v,f)=>`<h2 class="id-rot">${t}</h2><ul class="id-rol">${v.slice(0,5).map(([k,q])=>`<li>${f(k)}<span>${q} ${q==1?'item':'itens'}</span></li>`).join('')}</ul>`,bt=(id,t)=>`<i class="id-vao"></i><button class="bt" id="${id}">${t}</button>`;
 if(nr)return `<div class="vazio"><p><b>Tem ${vt} pra revisar hoje.</b> <span>${nr==1?'Leva um minuto.':vt>nr?`Vamos de ${nr} em ${nr}.`:'Leva uns minutos.'}</span></p>${rol('De onde vem',conta(r,i=>i.k.split('.')[0]),u=>UNIDADES[u].nome.pt)}${bt('rev',seg?'Continuar a revisão':'Revisar agora')}</div>`;
 if(seg)return `<div class="vazio"><p>A tua revisão ficou pela metade.</p>${bt('rev','Continuar a revisão')}</div>`;
 return `<div class="vazio"><p>${ds.length?`Nada pra revisar hoje. ${ds[0]!=ds[1]?'A próxima volta':'As próximas voltam'} em ${br(ds[0]).slice(0,5)}.`:'Faz a primeira lição. Depois, o que tu aprendeu volta aqui pra não esquecer.'}</p>${ds.length?rol('Próximas revisões',conta(ds,x=>x),x=>br(x).slice(0,5)):bt('bl','Ir para a trilha')}${ds.length>=6?bt('tm2','Treinar mesmo assim'):''}</div>`}
function revisarLiga(){if($('#tm2'))$('#tm2').onclick=uma(()=>comeca(-1,3,maisFracos()));if($('#rev'))$('#rev').onclick=uma(()=>{const g=guardadaAqui();g&&g.lic.u<0?retoma(g):comeca(-1,3)});if($('#bl'))$('#bl').onclick=()=>vaiPara('licoes')}
/* FRASES: toda aberta, serve pra viagem. frases() (busca e som) esta no app.js */
function frasesHTML(){const m=L.nome.toLowerCase();return `<div class="lista"><div class="id-busca">${icone('busca')}<input class="busca" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Português ou ${m}" aria-label="Procurar em português ou ${m}" value="${esc(busca)}"></div><div class="fila">${UNIDADES.map((x,u)=>`<button data-h="${u}">${x.nome.pt}</button>`).join('')}</div><p class="nota">Toca numa linha pra ouvir. As frases estão na forma masculina.</p><p class="nota" id="nada" hidden>Não achei. Tenta outra palavra.</p>${UNIDADES.map((x,u)=>`<section id="t${u}"><div class="id-tit"><h2>${x.nome.pt}</h2></div><div class="id-pap">${x.itens.map(i=>`<div class="lin">${linha(i)}</div>`).join('')}</div></section>`).join('')}</div>`}
/* botao voltar do celular, dentro do idioma: painel fecha, outra aba volta pra trilha, na trilha sai do app */
function voltaIdioma(){if(painel&&tela=='idioma'){abrePainel(false);return 1}if(tela=='idioma'&&aba!='licoes'){vaiPara('licoes');return 1}return 0}
