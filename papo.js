/* AGENTE 4: papo falado com o tamandua (tela). O roteiro esta em conversas.js e quem decide o que foi dito e qualResposta(). So o agente 4 edita este arquivo.
   Usa jogo={papo:1,...} e tela='jogo', entao sairJogo(), paraJogo(), depois() e window.voltar valem aqui tambem. */
const vezesPapo=id=>(S.c[L.id+':'+id]||[0])[0];
/* o papo abre quando os temas que preparam pra ele tem carimbo; o primeiro, ja na primeira licao feita. Papo feito nao tranca de novo.
   Devolve '' se esta aberto, ou a frase que diz quando abre */
function trancado(c){if(vezesPapo(c.id))return'';if(c===CONVERSAS[0])return UNIDADES.some((_,u)=>comecou(u))?'':'Abre depois da primeira lição.';const f=c.temas.filter(u=>UNIDADES[u]&&!feito(L.id,u));return f.length?`Abre depois de ${UNIDADES[Math.max(...f)].nome.pt}.`:''}
/* sugestao: o primeiro aberto ainda nao feito; com todos os abertos feitos, o mais antigo; sem nenhum aberto, o primeiro */
function sugerePapo(){const ab=CONVERSAS.filter(c=>!trancado(c)),q=c=>S.c[L.id+':'+c.id][1];
 return ab.find(c=>!vezesPapo(c.id))||ab.sort((a,b)=>q(a)<q(b)?-1:q(a)>q(b)?1:0)[0]||CONVERSAS[0]}
function papoHTML(){const s=sugerePapo(),x=trancado(s);
 return `<h2>Papo com o tamanduá</h2><div class="bilhete alto pp-dest"><div class="pp-cima"><div class="pp-info"><b>${s.nome}</b><p>${x||s.sit}</p></div><div class="imp pp-foto">${mascote('parado')}</div></div><p class="pp-cita" lang="${L.id}">${s.nos.a.f[L.id]}</p><i class="corte h"></i><div class="pp-bt">${x?'<button class="bt" id="ppli">Fazer a primeira lição</button>':`<button class="bt pp" data-c="${s.id}">Conversar</button>`}</div></div>
<div class="pp-fila">${CONVERSAS.map(c=>{const n=vezesPapo(c.id),x=trancado(c);return `<button class="pp pp-card" data-c="${c.id}"${x?' disabled':''}><span class="imp${x?' k0':''}">${ilustra(c.temas[0])}</span><b>${c.nome}</b><span>${x||(n?`Feito ${n} ${n==1?'vez':'vezes'}`:'Aberto')}</span></button>`}).join('')}</div>`}
function papoLiga(){app.querySelectorAll('.pp').forEach(b=>b.onclick=uma(()=>papo(b.dataset.c)));if($('#ppli'))$('#ppli').onclick=uma(()=>{const u=Math.max(0,temaP(L.id));comeca(u,Math.max(0,licaoP(L.id,u)))})}

const semRet=t=>t.replace('…','');
/* menor numero de trocas que ainda faltam a partir de um no */
const faltam=(c,no)=>{const r=c.nos[no].r;return r.length?1+Math.min(...r.map(x=>faltam(c,x.v))):0};
/* hist: [{f,ok}] do que o jogador disse; ok = o celular entendeu a fala. toca: modo de toque. trad: traducao aberta */
function papo(id){paraJogo();const c=CONVERSAS.find(c=>c.id==id);jogo=cria({papo:1,c,no:'a',hist:[],conv:[],falhas:0,toca:0,trad:!temVoz(),f:0});tela='jogo';falaTam()}
function pose(p){const m=$('#tam');if(m&&m.dataset.p!=p){m.dataset.p=p;m.innerHTML=mascote(p)}}
const noToque=g=>g.toca||g.falhas>1||!temVoz();
function falaTam(){const g=jogo,n=g.c.nos[g.no],t=n.f[L.id],v=temVoz();if(!n.r.length)return fimPapo(n);g.falhas=0;g.fila=[];g.vai=0;
 const de=g.f,f=g.f=Math.max(de,g.hist.length/(g.hist.length+faltam(g.c,g.no)));
 mesa('pp-tela',`<b>${g.c.nome}</b>${barraLingua(f,de)}`,
 `<div class="pp-hist" id="hist"><p class="pp-sit">${g.c.sit}</p>${g.conv.map(([q,x])=>`<p class="${q?'eu':'ele'}" lang="${L.id}">${x}</p>`).join('')}</div><div class="pp-fala"><div class="imp pp-foto" id="tam" data-p="falando">${mascote('falando')}</div><div class="pp-balao" lang="${L.id}">${t}<small id="trd" lang="pt-BR"${g.trad?'':' hidden'}>${n.f.pt}</small></div></div>
<div class="pp-ouves">${v?`<button class="ouve" id="o1">${SOM}Ouvir</button><button class="ouve" id="o2">Devagar</button>`:''}<button class="ouve" id="vtr" aria-pressed="${!!g.trad}">Tradução</button></div>
<p class="pp-msg" id="msg" aria-live="polite"></p><div class="pp-ops">${n.r.map((r,i)=>`<button class="op" data-n="${i}"><span><b lang="${L.id}">${r.f[L.id]}</b><small>${r.f.pt}${r.livre?' (e diz o teu nome)':''}</small></span><i class="pp-ic"></i></button>`).join('')}</div>`,
 `<div class="pp-pe"><button class="pp-mic" id="mic" aria-label="Falar">${MIC}</button><button class="bt leve" id="pula"></button></div>`);
 /* a lingua estica do ponto anterior ate o novo */
 const li=$('.lg-tr i');if(li&&de!=f){const fim=li.style.transform;li.style.transform=`translateX(${-100*(1-de)}%)`;void li.offsetWidth;li.classList.add('pp-lg');li.style.transform=fim}
 const diz=d=>{pose('falando');falar(t,d);g.fila=[];depois(g,Math.max(700,t.length*(d?100:60)),()=>pose('parado'))};
 if(v){$('#o1').onclick=()=>{cala(g);diz()};$('#o2').onclick=()=>{cala(g);diz(1)}}
 $('#vtr').onclick=()=>{g.trad=!g.trad;$('#trd').hidden=!g.trad;$('#vtr').setAttribute('aria-pressed',g.trad);assenta()};
 $('#pula').onclick=uma(()=>{cala(g);g.toca=!g.toca;g.falhas=0;$('.pp-ouves').classList.remove('olha');pose('parado');modo(g)});
 /* tocar na resposta: no modo de fala so ouve como se diz; no de toque, sem voz ou depois de 2 falhas, responde */
 app.querySelectorAll('.op').forEach((b,i)=>b.onclick=uma(()=>{if(g.vai)return;if(noToque(g))return responde(i,0);cala(g);pose('ouvindo');falar(semRet(n.r[i].f[L.id]));g.fila=[];depois(g,1200,()=>pose('parado'))}));
 $('#mic').onclick=()=>microfone(g,n);g.pausou=()=>cala(g);modo(g);diz()}
const RECADO=g=>noToque(g)?g.toca?'Toca na tua resposta:':'Fala uma destas, ou toca:':'Fala uma destas:';
function modo(g,msg){const q=noToque(g);$('#msg').textContent=msg||RECADO(g);$('#mic').hidden=!!g.toca;$('#pula').textContent=g.toca?'Quero falar':'Agora não posso falar';app.querySelectorAll('.pp-ic').forEach(x=>x.innerHTML=q?icone('segue'):SOM);assenta()}
/* tela baixa ou texto comprido: a mesma tela, com menos folga */
function assenta(){const s=$('.pp-tela');if(!s)return;s.classList.remove('cheio');if(s.offsetHeight>innerHeight+1)s.classList.add('cheio');/* conversa ate aqui: as falas mais antigas saem quando nao cabem inteiras */
 const h=$('#hist');[...h.children].forEach(x=>x.hidden=false);for(const x of h.children){if(h.scrollHeight<=h.clientHeight+1)break;x.hidden=true}}
addEventListener('resize',assenta);if(document.fonts)document.fonts.ready.then(assenta);
/* fecha o microfone sem contar nada */
function cala(g){const m=$('#mic');if(!m||!m.classList.contains('ativo'))return;paraOuvir();m.classList.remove('ativo');m.setAttribute('aria-label','Falar');pose('parado');$('#msg').textContent=RECADO(g)}
function microfone(g,n){const m=$('#mic');if(g.vai)return;if(m.classList.contains('ativo'))return cala(g);
 g.fila=[];m.classList.add('ativo');m.setAttribute('aria-label','Parar de escutar');$('#msg').textContent='Escutando…';pose('ouvindo');if(!A)calaVoz();
 ouvir((l,er)=>{if(!m.isConnected||!minha(g)||g.vai)return;m.classList.remove('ativo');m.setAttribute('aria-label','Falar');
  if(er){pose('parado');bip(0);/* sem permissao, sem idioma ou sem reconhecimento: nao adianta insistir, segue no toque */
   if([9,12,13,99].some(c=>ERRO[c]==er)){g.toca=1;return modo(g,er+' Por enquanto, toca na tua resposta.')}
   $('#msg').textContent=er;assenta();return}
  const k=qualResposta(n.r,l);if(k>=0)return responde(k,1);
  g.falhas++;bip(0);pose('pensando');if(temVoz())$('.pp-ouves').classList.add('olha');modo(g,g.falhas>1?'Sem problema. Toca na resposta que tu quer.':'Não entendi. Ouve de novo e repete.')})}
/* k: resposta escolhida; dita=1 quando foi falada. Falhou so quem tentou falar e nao foi entendido */
function responde(k,dita){const g=jogo,r=g.c.nos[g.no].r[k],b=app.querySelectorAll('.op')[k],ok=!!dita||g.falhas<2,ja=g.vai;paraOuvir();g.conv.push([0,g.c.nos[g.no].f[L.id]],[1,r.f[L.id]]);g.hist.push({f:r.f,ok});
 /* so tocar nao prova que sabe: a revisao so anota o que foi dito, ou o que nao saiu */
 if(r.f.k&&(dita||!ok))anotaJogo(r.f,ok);bip(1);g.no=r.v;g.vai=1;g.fila=[];
 if(ja)return falaTam();
 app.querySelectorAll('.op,#mic,#pula,.pp-ouves button').forEach(x=>x.disabled=true);app.querySelectorAll('.op').forEach(x=>x.classList.add(x==b?'certo':'fora'));$('.pp-ouves').classList.remove('olha');$('#msg').textContent=dita?'Entendi.':'Certo.';b.querySelector('.pp-ic').innerHTML=icone('certo');
 /* no toque o app diz a resposta em voz alta, pra pessoa ouvir como fica */
 let ms=700;pose('feliz');if(!dita&&temVoz()){const t=semRet(r.f[L.id]);falar(t);ms=Math.max(1100,Math.min(3000,t.length*75))}
 depois(g,ms,falaTam)}
function fimPapo(n){const g=jogo,t=n.f[L.id],id=g.c.id;fimConversa(id);g.vivo=0;const un=h=>{const v=new Set();return h.map(x=>x.f).filter(f=>!v.has(f.pt)&&v.add(f.pt))},rv=un(g.hist.filter(h=>!h.ok)),di=un(g.hist).filter(f=>!rv.some(x=>x.pt==f.pt)),gr=(h,l)=>l.length?`<div class="jg-rever"><h2>${h}</h2>${l.map(linha).join('')}</div>`:'';
 falar(t);
 app.innerHTML=`<section class="jogo jg-fim pp-fim"><h1>Papo feito</h1><p class="pp-cena">${g.c.nome}</p><div class="pp-fala"><div class="imp pp-foto">${mascote('feliz')}</div><div class="pp-balao" lang="${L.id}">${t}<small lang="pt-BR">${n.f.pt}</small></div></div>${gr('Pra olhar de novo',rv)}${gr('O que tu disse',di)}<div class="jg-pe"><button class="bt" id="ok">Conversar de novo</button><button class="bt leve" id="vt">Voltar</button></div></section>`;
 scrollTo(0,0);app.querySelectorAll('.fr').forEach(b=>b.onclick=()=>falar(semRet(b.dataset.t)));$('#ok').onclick=uma(()=>papo(id));$('#vt').onclick=uma(voltaJogos)}
