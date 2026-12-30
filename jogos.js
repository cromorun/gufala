/* AGENTE 4: aba Praticar e os tres jogos. So o agente 4 edita este arquivo.
   Vem depois do app.js e usa o nucleo dele: L, S, temVoz, falar, paraOuvir, bip, norm, mist, uma, linha, abre, fecha,
   S.r (o que ja foi visto), palavrasJogo(u), anotaJogo(i,ok), fimJogo(id,pontos,menorMelhor). */
const JOGOS=[
{id:'esteira',nome:'Esteira de malas',regra:'Escuta e toca na mala certa antes que ela passe.'},
{id:'memoria',nome:'Selos trocados',regra:'Vira os selos e junta a palavra com a tradução.'},
{id:'chamada',nome:'Última chamada',regra:'Um minuto pra dizer se a tradução está certa.'}];
let jogo=null;

/* ---------- aba e folhas ---------- */
const recorde=id=>S.j[L.id+':'+id];
/* so entra nos jogos o que a pessoa ja viu nas licoes. fr: com frases */
const PALAVRA=i=>!i.frase||i.k.startsWith('2.');
function vistas(u=-1,fr){const p=L.id+':'+(u<0?'':u+'.');return Object.keys(S.r).filter(k=>k.startsWith(p)).map(k=>item(k.slice(L.id.length+1))).filter(i=>i&&(fr||PALAVRA(i)))}
const abertos=()=>unicas(vistas()).length>=6;
/* tema com pouca palavra vista completa com outras ja vistas; palavrasJogo e so a rede de seguranca */
function bolsa(u,fr){const v=vistas(u,fr);if(unicas(v).length>=6)return v;const t=[...new Set([...v,...sorteia(vistas(-1,fr))])];return unicas(t).length>=6?t.slice(0,Math.max(v.length,10)):palavrasJogo(u,fr)}
const comecou=u=>prog(L.id,u).l.some(x=>x);
/* de que tema vem as palavras dos jogos: -1 e tudo que ja foi visto. Vale ate trocar de idioma */
let temaJ={l:'',u:-1};
const temaAba=()=>temaJ.l==L.id&&UNIDADES[temaJ.u]&&comecou(temaJ.u)?temaJ.u:-1;
const nomeT=u=>u<0?'Tudo que já vi':UNIDADES[u].nome.pt;
const TRANCA='Faz a primeira lição pra liberar os jogos.';
function praticarHTML(){const ab=abertos(),ts=UNIDADES.filter((_,u)=>comecou(u)).length;return `<div class="jogos">${papoHTML()}<h2>Jogos</h2>${!ab?`<p class="jg-dica" id="jtr">${TRANCA}</p>`:ts>1?`<button class="jg-tema" id="jtema"><span>Palavras: <b>${nomeT(temaAba())}</b></span><i>Trocar</i></button>`:''}${JOGOS.map(j=>{const r=recorde(j.id);return `<button class="bilhete jg" data-j="${j.id}"${ab?'':' disabled'}><span class="imp jg-des${ab?'':' k0'}">${ilustraJogo(j.id)}</span><i class="corte"></i><span class="jg-tx"><b>${j.nome}</b><span>${j.regra}</span>${r!=null?`<span class="jg-rec">${icone('recorde')}Recorde: ${r}</span>`:''}</span></button>`}).join('')}</div>`}
function praticarLiga(){papoLiga();app.querySelectorAll('.jg').forEach(b=>b.onclick=uma(()=>joga(b.dataset.j,temaAba())));if($('#jtema'))$('#jtema').onclick=uma(escolheTema)}
function escolheTema(){const a=temaAba();abre(`<h2>Palavras dos jogos</h2><p>Escolhe de onde elas vêm.</p><div class="jg-temas">${[-1,...UNIDADES.keys()].filter(u=>u<0||comecou(u)).map(u=>`<button data-t="${u}"${u==a?' class="on" aria-pressed="true"':''}>${nomeT(u)}${u==a?icone('certo'):''}</button>`).join('')}</div>`);
 folha.querySelectorAll('[data-t]').forEach(b=>b.onclick=uma(()=>{temaJ={l:L.id,u:+b.dataset.t};fecha();$('#jtema b').textContent=nomeT(temaJ.u)}))}
/* folha pra treinar o tema u: jogos e, se houver, o papo que usa o tema. Vem da folha do tema */
function abreJogos(u){const ab=abertos()&&comecou(u),cs=CONVERSAS.filter(c=>c.temas.includes(u)),l=(a,d,n,t,x)=>`<button class="li jg-li" ${a}${x?' disabled':''}><i class="imp${x?' k0':''}">${d}</i><b>${n}${x?`<small>${x}</small>`:''}</b>${x?'':`<span>${t}</span>`}</button>`;
 abre(`<h2>Praticar</h2><p>${UNIDADES[u].nome.pt}</p>${cs.map(c=>l(`data-c="${c.id}"`,ilustra(c.temas[0]),c.nome,'Papo',trancado(c))).join('')}${JOGOS.map(j=>l(`data-j="${j.id}"`,ilustraJogo(j.id),j.nome,'Jogo',ab?'':'Abre com a primeira lição deste tema.')).join('')}`);
 folha.querySelectorAll('.li').forEach(b=>b.onclick=uma(()=>{fecha();b.dataset.c?papo(b.dataset.c):joga(b.dataset.j,u)}))}

/* ---------- relogio comum: um so requestAnimationFrame. Com a folha aberta ou o app em segundo plano, tempo, movimento e esperas param ---------- */
const parado=()=>document.hidden||!!folha.className;
const calmo=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const cria=x=>Object.assign({vivo:1,rel:0,fila:[],raf:0},x);
const minha=g=>g===jogo&&g.vivo;
/* roda f daqui a ms de jogo (nao de parede) */
function depois(g,ms,f){g.fila.push({t:g.rel+ms,f});liga(g)}
function liga(g){if(g.raf||!minha(g))return;let ant=0;
 const q=ts=>{g.raf=0;if(!minha(g))return;const dt=ant?Math.min(100,ts-ant):0;ant=ts;
  if(parado())g.par=1;
  else{if(g.par){g.par=0;if(g.volta)g.volta()}
   g.rel+=dt;const v=g.fila.filter(x=>x.t<=g.rel);g.fila=g.fila.filter(x=>x.t>g.rel);
   for(const x of v){if(!minha(g))return;x.f()}
   if(minha(g)&&g.passo)g.passo(dt)}
  if(minha(g)&&(g.passo||g.fila.length)&&!g.raf)g.raf=requestAnimationFrame(q)};
 g.raf=requestAnimationFrame(q)}
/* saiu do app no meio de um jogo com tempo: espera a pessoa voltar e mandar seguir */
document.addEventListener('visibilitychange',()=>{const g=jogo;if(document.hidden&&tela=='jogo'&&g&&g.vivo&&g.passo&&!g.papo&&!folha.className)pausa('Jogo em pausa','O tempo está parado.')});

/* ---------- moldura ---------- */
/* cl: classe da tela. d: o que fica no topo, depois do X. pe: rodape */
function mesa(cl,d,h,pe=''){app.innerHTML=`<section class="jogo ${cl}"><div class="cima"><button id="jx" aria-label="Parar">${icone('fecha')}</button>${d}</div>${h}${pe}</section>`;$('#jx').onclick=sairJogo;scrollTo(0,0)}
/* letra menor ate a palavra mais comprida caber sem partir */
function cabe(b,t,m){b.style.fontSize=t+'px';while(t>13&&b.scrollWidth>m)b.style.fontSize=--t+'px'}

/* ---------- sorteio e nivel ---------- */
/* palavras sem repetir significado nem escrita, pra nunca ter duas respostas certas */
function unicas(its){const a=new Set(),b=new Set();return its.filter(i=>{const x=norm(i[L.id],L.id);if(a.has(x)||b.has(i.pt))return 0;a.add(x);b.add(i.pt);return 1})}
const difere=i=>x=>x.pt!=i.pt&&norm(x[L.id],L.id)!=norm(i[L.id],L.id);
/* embaralha, mas o que apareceu ha pouco nos jogos vai pro fim: cada partida traz itens diferentes enquanto houver */
const saiu=new Map();let vez=0;
const sorteia=its=>mist(its).map(i=>[saiu.get(L.id+i.k)||0,i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const usou=i=>saiu.set(L.id+i.k,++vez);
/* n que enganam: primeiro as do mesmo tema quando o jogo ja esta dificil */
function erradas(g,i,n){const o=mist(g.p.filter(difere(i))),u=i.k.split('.')[0];if(Math.random()<g.nv/4)o.sort((a,b)=>(b.k.split('.')[0]==u)-(a.k.split('.')[0]==u));return o.slice(0,n)}
/* nivel 0 a 5 de cada jogo e idioma, guardado em S.j['en:esteira.n']. Foi bem, sobe um; foi mal, desce um */
const NMAX=5,nivel=id=>Math.min(NMAX,S.j[L.id+':'+id+'.n']||0);
function ajusta(id,p){const d=id=='esteira'?(p>=10)-(p<5):id=='memoria'?(p<=12)-(p>20):(p>=18)-(p<8);S.j[L.id+':'+id+'.n']=Math.max(0,Math.min(NMAX,nivel(id)+d));salva()}

/* primeira tentativa de cada palavra na partida: conta pra revisao. Errada entra na lista do fim */
function tentou(g,i,ok){g.n++;if(ok!=null&&g.desde!=null){g.tr+=g.rel-g.desde;g.nr++}if(!g.viu.has(i.k)){g.viu.add(i.k);anotaJogo(i,ok)}if(!ok&&!g.er.includes(i))g.er.push(i)}
function joga(id,u){paraJogo();jogo=cria({id,u,nv:nivel(id),x:0,pts:0,n:0,tr:0,nr:0,viu:new Set(),er:[]});tela='jogo';({esteira,memoria,chamada})[id](jogo)}
/* para tudo que anda sozinho: tempo, animacao, voz e microfone. Pode ser chamada mais de uma vez */
function calaVoz(){if(A)A.calar();else if('speechSynthesis' in window)speechSynthesis.cancel()}
function paraJogo(){if(jogo){jogo.vivo=0;jogo.fila=[];cancelAnimationFrame(jogo.raf);jogo.raf=0}paraOuvir();calaVoz()}
function voltaJogos(){paraJogo();jogo=null;aba='praticar';idioma();scrollTo(0,0)}
function pausa(t,p){if(jogo&&jogo.pausou)jogo.pausou();paraOuvir();calaVoz();
 abre(`<h2>${t}</h2><p>${p}</p><button class="bt" id="fc">Continuar</button><button class="bt leve" id="sr">Parar</button>`);$('#fc').onclick=fecha;$('#sr').onclick=uma(()=>{fecha();voltaJogos()})}
/* X e botao voltar do celular (window.voltar chama esta). Vale pro jogo e pro papo. Com a folha aberta tudo fica parado */
function sairJogo(){if(!jogo||!jogo.vivo)return voltaJogos();jogo.papo?pausa('Parar o papo?','Tu pode começar de novo quando quiser.'):pausa('Parar o jogo?','Esta rodada não fica guardada.')}

/* ---------- fim ---------- */
const FIM={
esteira:n=>n==1?'mala certa, de 12':'malas certas, de 12',
memoria:n=>'jogadas pra achar os 6 pares',
chamada:n=>n==1?'acerto em um minuto':'acertos em um minuto'};
const seg=ms=>(ms/1000).toFixed(1).replace('.',',')+' s';
/* placar: so numero que ajuda a pessoa a se medir contra ela mesma */
function acabou(){const g=jogo,{id,u,pts,er}=g,m=id=='memoria',ant=recorde(id),nv=nivel(id),novo=fimJogo(id,pts,m);ajusta(id,pts);paraJogo();
 const l=er.slice(0,4),t=Math.round(g.rel/1000),nd=nivel(id),ls=[];
 if(ant!=null)ls.push([novo?'Recorde anterior':'Recorde',novo?ant:recorde(id)]);
 if(m)ls.push(['Tempo',`${t/60|0}:${String(t%60).padStart(2,'0')}`]);
 else if(g.n){if(id=='chamada')ls.push(['Precisão',Math.round(pts/Math.max(pts,g.n)*100)+'%']);if(g.nr)ls.push(['Ritmo',seg(g.tr/g.nr)+' por resposta'])}
 ls.push(['Nível',nd==nv?nd+1:`${nv+1}, agora ${nd+1}`]);
 app.innerHTML=`<section class="jogo jg-fim"><div class="jg-topo"><h1>${novo?'Recorde novo':'Jogo feito'}</h1><p class="jg-num"><b>${pts}</b><span>${FIM[id](pts)}</span></p><dl class="jg-placar">${ls.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>${l.length?`<div class="jg-rever"><h2>${m?'Estas deram mais trabalho':'Pra olhar de novo'}</h2>${l.map(linha).join('')}</div>`:''}<div class="jg-pe"><button class="bt" id="ok">Jogar de novo</button><button class="bt leve" id="vt">Voltar</button></div></section>`;
 scrollTo(0,0);app.querySelectorAll('.fr').forEach(b=>b.onclick=()=>falar(b.dataset.t));$('#ok').onclick=uma(()=>joga(id,u));$('#vt').onclick=uma(voltaJogos)}

/* ---------- 1. ESTEIRA DE MALAS ---------- */
const VAO=10;
/* 7 s pra atravessar, caindo ate 4,5 s na partida; cada nivel tira mais um pouco */
const tempoE=g=>Math.max(3300,7000-2500*g.x/(g.tot-1)-g.nv*280);
function esteira(g){g.tot=12;const p=g.p=unicas(sorteia(bolsa(g.u)));g.q=p.slice(0,g.tot);while(g.q.length<g.tot){const m=mist(p);if(m[0]===g.q[g.q.length-1])m.push(m.shift());g.q.push(...m)}g.q.length=g.tot;
 g.calmo=calmo();
 mesa('jg-est',`<b id="rod"></b><span class="jg-pts">${icone('certo')}<span id="pts">0</span></span>`,
 `<div class="jg-hastes"></div><div class="jg-placa" id="placa" aria-live="polite"></div><div class="jg-pista${g.calmo?' calma':''}" id="pista"><div class="jg-malas" id="malas"></div><div class="jg-cinta"><i id="cinta"></i></div></div>`,
 temVoz()?`<button class="bt jg-ouvir" id="o1">${SOM}Ouvir de novo</button>`:'<p class="jg-dica">Lê a palavra na placa e toca na mala.</p>');
 if($('#o1'))$('#o1').onclick=()=>g.i&&falar(g.i[L.id]);
 g.volta=()=>{if(g.aberta)falar(g.i[L.id])};
 g.passo=dt=>andaEsteira(g,dt);rodadaE(g);liga(g)}
function rodadaE(g){const i=g.i=g.q[g.x];if(!i)return acabou();usou(i);
 const o=g.o=mist([i,...erradas(g,i,2)]);
 $('#rod').textContent=`Mala ${g.x+1} de ${g.tot}`;
 $('#placa').className='jg-placa';$('#placa').innerHTML=temVoz()?`<span class="jg-fal">${SOM}</span><span>Qual é a mala?</span>`:`<b lang="${L.id}">${i[L.id]}</b><span>Qual é a mala?</span>`;
 const m=$('#malas');m.classList.remove('desliza');m.innerHTML=o.map((x,n)=>`<button class="jg-mala c${(n+g.x)%3}" data-n="${n}"${x===i?' data-ok="1"':''}><i class="alca"></i><span>${x.pt}</span></button>`).join('');
 const bs=[...m.children];g.w=bs[0].offsetWidth;g.W=$('#pista').offsetWidth;g.ini=g.W-g.w-VAO;g.px=g.calmo?0:g.W+20;g.T=tempoE(g);g.te=0;g.aberta=1;
 /* a mala anda: vale o encostar do dedo, nao o soltar */
 bs.forEach((b,n)=>{const s=b.lastChild;cabe(s,17,s.clientWidth);b.onpointerdown=()=>escolheE(g,n);b.onclick=()=>escolheE(g,n)});
 g.desde=g.rel;poe(g);falar(i[L.id])}
const PARADA=8000;
const poe=g=>{if(g.calmo)return void($('#cinta').style.transform=`scaleX(${Math.max(0,1-g.te/PARADA)})`);$('#malas').style.transform=`translate3d(${g.px}px,0,0)`;$('#cinta').style.transform=`translate3d(${(g.px%28)-28}px,0,0)`};
function andaEsteira(g,dt){if(!g.aberta)return;if(g.calmo){g.te+=dt;poe(g);if(g.te>=PARADA)resolveE(g,-1);return}
 g.px-=dt*(g.px>g.ini?1.1:(g.W+g.w)/g.T);poe(g);
 const k=g.o.indexOf(g.i);if(g.px+k*(g.w+VAO)+g.w*.62<0)resolveE(g,-1)}
function escolheE(g,n){if(!minha(g)||!g.aberta||parado())return;resolveE(g,n)}
/* n: mala tocada, ou -1 se a certa passou */
function resolveE(g,n){g.aberta=0;const i=g.i,k=g.o.indexOf(i),ok=n==k,bs=[...$('#malas').children],pl=$('#placa');
 bip(ok);if(n<0)g.desde=null;tentou(g,i,ok);bs[k].insertAdjacentHTML('beforeend',icone('certo'));pl.className='jg-placa '+(ok?'sim':'nao');pl.innerHTML=`<b lang="${L.id}">${i[L.id]}</b><span>${i.pt}</span>`;
 if(ok){g.pts++;$('#pts').textContent=g.pts;bs.forEach((b,m)=>b.classList.add(m==k?'certa':'fora'))}
 else{falar(i[L.id]);bs[k].classList.add('certa');if(n>=0){bs[n].classList.add('errada');bs[n].insertAdjacentHTML('beforeend',icone('errado'))}bs.forEach((b,m)=>m!=k&&m!=n&&b.classList.add('fora'));
  /* a certa volta inteira pra dentro da tela */
  if(!g.calmo){const x=g.px+k*(g.w+VAO),d=Math.max(12,Math.min(g.W-g.w-12,x))-x;if(d){$('#malas').classList.add('desliza');g.px+=d;poe(g)}}
  /* a palavra errada volta ainda nesta partida */
  if(g.x+3<g.tot&&g.q[g.x+2]!==i&&g.q[g.x+4]!==i)g.q[g.x+3]=i}
 depois(g,ok?800:1700,()=>{g.x++;rodadaE(g)})}

/* ---------- 2. SELOS TROCADOS ---------- */
/* a partir do nivel 1, um selo por nivel so fala: a palavra aparece escrita quando acha o par */
function memoria(g){g.passo=()=>{};const curta=i=>[i[L.id],i.pt].every(t=>t.length<20&&t.split(/[ -]/).every(w=>w.length<12)),um=unicas(sorteia(bolsa(g.u))),bom=um.filter(curta),
 p=unicas([...bom,...sorteia(vistas(g.u,1)).filter(curta),...sorteia(vistas()).filter(curta),...um]).slice(0,6);p.forEach(usou);
 g.tot=p.length;g.ach=0;g.ab=[];g.err={};const mudos=temVoz()?g.nv:0;
 g.c=mist(p.flatMap((i,n)=>[{i,l:1,m:n<mudos},{i,l:0}]));
 mesa('jg-mem',`<b><span id="ach">0</span> de ${g.tot} pares</b><span class="jg-pts"><span id="pts">0</span>&nbsp;<span id="jgd">jogadas</span></span>`,
 `<div class="jg-selos">${g.c.map((c,n)=>`<button class="jg-selo${c.m?' mudo':''}" data-n="${n}" data-k="${c.i.k}" aria-label="Selo ${n+1}, virado"><span class="gira"><span class="selo verso"><span class="imp"><span class="tex">${textura('guilhoche')}</span></span></span><span class="selo face ${c.l?'pal':''}"><span class="imp"${c.l?` lang="${L.id}"`:''}><b>${c.l?c.i[L.id]:c.i.pt}</b>${c.m?SOM:''}</span></span></span></button>`).join('')}</div>`);
 app.querySelectorAll('.jg-selo').forEach((b,n)=>{b.onclick=()=>vira(g,n);const t=b.querySelector('b');const m=t.parentNode.clientWidth-8;cabe(t,18,m);if(t.scrollWidth>m)t.textContent=parte(t.textContent)})}
/* palavra que nao cabe nem na letra menor: hifen depois de uma vogal perto do meio */
const parte=t=>t.split(' ').map(w=>{if(w.length<11)return w;let k=w.length>>1;while(k>3&&!/[aeiouy]/i.test(w[k-1]))k--;return w.slice(0,k)+'\u00AD'+w.slice(k)}).join(' ');
function vira(g,n){if(!minha(g)||parado())return;const bs=app.querySelectorAll('.jg-selo'),c=g.c[n],b=bs[n];if(c.f||g.ab.includes(n)){if(c.l&&temVoz()&&g.ab.length<2)falar(c.i[L.id]);return}
 if(g.ab.length==2)desvira(g);
 b.classList.add('on');b.setAttribute('aria-label',c.l?c.i[L.id]:c.i.pt);g.ab.push(n);if(c.l)falar(c.i[L.id]);
 if(g.ab.length<2)return;
 g.pts++;$('#pts').textContent=g.pts;$('#jgd').textContent=g.pts==1?'jogada':'jogadas';
 const[x,y]=g.ab;if(g.c[x].i===g.c[y].i){g.ab=[];[x,y].forEach(k=>{g.c[k].f=1;bs[k].classList.add('par');bs[k].classList.remove('mudo')});$('#ach').textContent=++g.ach;depois(g,230,()=>{bip(1);[x,y].forEach(k=>bs[k].insertAdjacentHTML('beforeend',`<span class="jg-selado">${icone('certo')}</span>`))});if(g.ach==g.tot)depois(g,1300,()=>{g.er=Object.values(g.err).filter(e=>e.n>1).sort((a,b)=>b.n-a.n).map(e=>e.i);acabou()});return}
 [x,y].forEach(k=>{const i=g.c[k].i,e=g.err[i.k]=g.err[i.k]||{i,n:0};if(g.c[k].v)e.n++;g.c[k].v=1});
 const t=g.vez=(g.vez||0)+1;depois(g,1000,()=>{if(g.vez==t&&g.ab.length==2)desvira(g)})}
/* fecha os dois que nao combinaram; tocar noutro selo antes disso tambem fecha */
function desvira(g){const bs=app.querySelectorAll('.jg-selo');g.ab.forEach(k=>{bs[k].classList.remove('on');bs[k].setAttribute('aria-label',`Selo ${k+1}, virado`)});g.ab=[]}

/* ---------- 3. ULTIMA CHAMADA ---------- */
const MINUTO=60000,PENA=3000;
/* nivel 1 em diante mistura frases curtas com as palavras */
function chamada(g){g.p=unicas(bolsa(g.u,g.nv>0).filter(i=>!i.frase||i.k.startsWith('2.')||Math.max(i[L.id].length,i.pt.length)<20+g.nv*4));g.fi=[];g.sa=[];g.te=0;g.corre=0;
 mesa('jg-cha',`<b>Última chamada</b><span class="jg-pts">${icone('certo')}<span id="pts">0</span></span>`,
 `<div class="jg-tempo">${icone('tempo')}<div><i id="tp"></i></div><span id="seg">60</span></div><div class="jg-hastes"></div><div class="jg-painel" id="painel"><div class="jg-lin"><b id="pal" lang="${L.id}"></b></div><div class="jg-lin"><b id="tra"></b></div></div><p class="jg-dica" id="dica" aria-live="polite"></p>`,
 `<div class="dois"><button class="bt" data-r="0">${icone('errado')}Errado</button><button class="bt" data-r="1">${icone('certo')}Certo</button></div>`);
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>respondeC(g,b.dataset.r==1));
 g.passo=dt=>{if(!g.corre)return;g.te+=dt;relogioC(g);if(g.te>=MINUTO){g.corre=g.aberta=0;acabou()}};
 g.volta=()=>{if(g.aberta)falar(g.i[L.id])};
 proximaC(g);$('#dica').textContent='A tradução está certa? O tempo começa na primeira resposta.';liga(g)}
function relogioC(g){const f=Math.max(0,1-g.te/MINUTO);$('#tp').style.transform=`scaleX(${f})`;const s=Math.ceil(f*60);if(s!=g.seg){g.seg=s;$('#seg').textContent=s}}
function proximaC(g){if(!g.fi.length){g.fi=sorteia(g.p);if(g.fi[0]===g.i)g.fi.push(g.fi.shift())}if(!g.sa.length)g.sa=mist([1,1,1,0,0,0]);
 const i=g.i=g.fi.shift();usou(i);g.ok=!!g.sa.pop();const o=g.ok?i:(erradas({p:g.p.filter(x=>x.frase==i.frase),nv:g.nv},i,1)[0]||erradas(g,i,1)[0]);
 const p=$('#painel');p.className='jg-painel';texto($('#pal'),i[L.id],34);texto($('#tra'),o.pt,26);$('#dica').textContent='';
 g.aberta=1;g.desde=g.rel;falar(i[L.id])}
function texto(b,t,n){b.textContent=t;if(t.length>18)n=Math.min(n,24);cabe(b,n,b.parentNode.clientWidth-20)}
function respondeC(g,r){/* trava curta: toque duplo nao responde a palavra seguinte */
 if(!minha(g)||!g.aberta||parado()||(g.te&&g.rel-g.desde<250))return;g.aberta=0;const ok=r==g.ok,p=$('#painel');bip(ok);tentou(g,g.i,ok);
 if(ok){g.corre=1;g.pts++;$('#pts').textContent=g.pts;p.classList.add('sim');depois(g,260,()=>proximaC(g))}
 else{g.corre=0;p.classList.add('nao');texto($('#tra'),g.i.pt,26);$('#dica').textContent=g.ok?'Estava certa. Menos 3 segundos.':'A certa é esta. Menos 3 segundos.';g.te=Math.min(MINUTO,g.te+PENA);relogioC(g);depois(g,1200,()=>{g.corre=1;if(g.te<MINUTO)proximaC(g)})}}
