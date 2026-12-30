/* TREINO POLIGLOTA E META DO DIA. Vem por ultimo no index.html, depois de papo.js.
   Usa do app: S, L, tela, lic, salva, tema0, item, idioma, anotaJogo, treinou, moldura, faixa, rodape, estica, sinal, btOuve, ligaOuve, falar, ouvir, parecido, passou, abre, fecha.
   Guarda em S: S.pl = idiomas do ultimo treino; S.pr = [certas, perguntas, dia] do ultimo treino; S.m = {g: meta em minutos, t: {'2026-12-29': segundos}}. */
/* ======== META DO DIA ======== */
const MT_OCIO=30000,MT_DIAS=60,MT_OP=[[5,'5 minutos','Uma lição'],[10,'10 minutos','Uma lição e a revisão'],[20,'20 minutos','Lição, revisão e um papo'],[0,'Sem meta','Tu treina quando quiser']];
{const m=ob(S.m)?S.m:{},t=ob(m.t)?m.t:{},n={};Object.keys(t).filter(d=>ehDia(d)&&Number.isFinite(t[d])&&t[d]>0).sort().slice(-MT_DIAS).forEach(d=>n[d]=Math.min(86400,Math.round(t[d])));S.m={g:[5,10,20].includes(m.g)?m.g:0,t:n}}
let mtVisto=0,mtToque=-1e9,mtLigado=false,mtResto=0,mtSalvo=0;
const mtAgora=()=>performance.now(),mtTreina=()=>!document.hidden&&!folha.className&&(tela=='licao'||(tela=='poli'&&!!pol&&!!pol.vivo)||(tela=='jogo'&&typeof jogo!='undefined'&&!!jogo&&!!jogo.vivo));
const mtSeg=d=>S.m.t[d||dia(0)]||0,mtMin=s=>Math.floor(s/60);
/* soma o tempo desde a ultima chamada, ate 30 s depois do ultimo toque. Pode ser chamada a qualquer hora, quantas vezes quiser */
function marcaTempo(){const h=mtAgora(),t=mtTreina();if(mtLigado){const d=Math.min(h,mtToque+MT_OCIO)-mtVisto;if(d>0)mtResto+=d}
 mtVisto=h;const parou=mtLigado&&!t;mtLigado=t;
 if(mtResto>=1000){const s=Math.floor(mtResto/1000),k=dia(0),v=dia(1-MT_DIAS);mtResto-=s*1000;S.m.t[k]=(S.m.t[k]||0)+s;Object.keys(S.m.t).forEach(d=>{if(d<v)delete S.m.t[d]})}
 if(parou||h-mtSalvo>15000&&t){mtSalvo=h;salva()}}
const mtTocou=()=>{marcaTempo();mtToque=mtAgora()};
['pointerdown','touchstart','keydown'].forEach(n=>addEventListener(n,mtTocou,{capture:true,passive:true}));
document.addEventListener('visibilitychange',marcaTempo);addEventListener('pagehide',marcaTempo);setInterval(marcaTempo,1000);
/* quem responde falando tambem esta treinando */
{const f=window.onFala;window.onFala=l=>{mtTocou();f(l)}}
/* meta no topo: relogio e '6 de 10'. Sem meta, nada: o convite e a linha Meta do dia do painel de idiomas */
function metaCurta(){marcaTempo();const g=S.m.g,m=mtMin(mtSeg());return g?`<button class="mt-curta" onclick="abreMeta()" aria-label="Meta do dia: ${m} de ${g} minutos. Mudar a meta">${icone(m>=g?'certo':'tempo')}<b>${m} de ${g}</b></button>`:''}
const metaHTML=metaCurta; /* nome antigo: a trilha confere por ele se a meta existe */
function abreMeta(){marcaTempo();const g=S.m.g;let n=0;for(let i=0;i<7;i++)n+=mtSeg(dia(-i));n=mtMin(n);
 abre(`<h2>Meta do dia</h2><p>Quanto tempo tu quer treinar por dia? Se um dia não der, tudo bem.</p><div class="mt-ops">${MT_OP.map(([k,a,b])=>`<button class="mt-op${k==g?' on':''}" data-m="${k}" aria-pressed="${k==g}"><div><b>${a}</b><span>${b}</span></div>${k==g?icone('certo'):''}</button>`).join('')}</div>${n?`<p class="mt-nota">Nos últimos 7 dias tu treinou ${n} ${n==1?'minuto':'minutos'}.</p>`:''}`);
 folha.querySelectorAll('.mt-op').forEach(b=>b.onclick=uma(()=>{S.m.g=+b.dataset.m;salva();fecha();if(typeof redesenha=='function')redesenha()}))}

/* ======== TREINO POLIGLOTA ======== */
let pol=null,pgAba=false;
if(!Array.isArray(S.pr)||!Number.isInteger(S.pr[0])||!Number.isInteger(S.pr[1])||S.pr[0]<0||S.pr[1]<1||!ehDia(S.pr[2]))delete S.pr;
const pgIdi=l=>IDIOMAS.find(x=>x.id==l),pgNm=l=>pgIdi(l).nome.toLowerCase(),pgLista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
/* roda f como se o idioma aberto fosse l (voz, revisao e comparacao de texto usam L) */
const pgEm=(l,f)=>{const o=L;L=pgIdi(l);try{return f()}finally{L=o}};
const pgFrase=i=>i.frase&&!i.k.startsWith('2.'),pgVoz=l=>pgEm(l,temVoz);
/* comecou = ja viu pelo menos um item nesse idioma */
const pgComecou=()=>{const v=new Set(Object.keys(S.r).filter(k=>item(k.split(':')[1])).map(k=>k.split(':')[0]));return IDIOMAS.map(l=>l.id).filter(l=>v.has(l))};
function pgEscolha(){const c=pgComecou(),p=Array.isArray(S.pl)?IDIOMAS.map(l=>l.id).filter(l=>S.pl.includes(l)):[];return p.length>1&&p.some(l=>c.includes(l))?p:c}
const pgCapa=(l,on,sub)=>`<button class="pg-cp l-${l}${on?' on':''}" data-l="${l}"${on==null?'':` aria-pressed="${on}"`}><div><b>${pgIdi(l).nome}</b>${sub?`<span>${sub}</span>`:''}</div>${on?icone('certo'):emblema(l)}</button>`;
/* miolo da aba Poliglota. Com menos de dois idiomas comecados, convida a comecar outro */
function telaPoliglota(){const c=pgComecou(),u=S.pr;
 if(c.length<2)return `<div class="pg-aba"><h1>Treino poliglota</h1><p>${c.length?`Aqui tu treina dois idiomas ou mais ao mesmo tempo. Tu já começou ${pgNm(c[0])}. Falta começar outro.`:'Aqui tu treina dois idiomas ou mais ao mesmo tempo. Começa por uma lição em cada um.'}</p><h2>${c.length?'Começar outro idioma':'Escolhe o primeiro'}</h2><div class="pg-cps" data-novo="1">${IDIOMAS.filter(l=>!c.includes(l.id)).map(l=>pgCapa(l.id,null)).join('')}</div></div>`;
 const e=pgEscolha();return `<div class="pg-aba"><h1>Treino poliglota</h1><p>A mesma ideia passa de um idioma pro outro. São 12 perguntas, uns 3 minutos, só com o que tu já viu.</p>${u?`<p class="pg-ult">Último treino, ${br(u[2]).slice(0,5)}<b>${u[0]} de ${u[1]}</b></p>`:''}<h2>Idiomas do treino</h2><div class="pg-cps">${IDIOMAS.map(l=>pgCapa(l.id,e.includes(l.id),c.includes(l.id)?'':'Ainda novo')).join('')}</div><button class="bt" id="pgv"></button></div>`}
/* cliques da aba; chamar logo depois de por telaPoliglota() na tela */
function ligaPoliglota(){const c=pgComecou(),cx=$('.pg-aba'),bs=[...cx.querySelectorAll('.pg-cp')];pgAba=!folha.className;
 if(cx.querySelector('[data-novo]')){bs.forEach(b=>b.onclick=uma(()=>{fecha();abreL(b.dataset.l);aba='licoes';const u=temaP(L.id);if(u<0){idioma();scrollTo(0,0)}else comeca(u,licaoP(L.id,u))}));return}
 const e=new Set(pgEscolha()),v=$('#pgv'),des=()=>{bs.forEach(b=>{const l=b.dataset.l,on=e.has(l);if(b.classList.contains('on')!=on){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.lastElementChild.remove();b.insertAdjacentHTML('beforeend',on?icone('certo'):emblema(l))}});
  const n=e.size,visto=c.some(l=>e.has(l));v.disabled=n<2||!visto;v.textContent=n<2?'Escolhe pelo menos dois':visto?'Começar':'Inclui um que tu já começou'};
 bs.forEach(b=>b.onclick=()=>{const l=b.dataset.l;e.has(l)?e.delete(l):e.add(l);des()});des();
 v.onclick=uma(()=>{S.pl=IDIOMAS.map(l=>l.id).filter(l=>e.has(l));salva();fecha();pgComeca(S.pl)})}
/* o mesmo numa folha, pra abrir de qualquer tela */
function abrePoliglota(){abre(telaPoliglota());ligaPoliglota()}
/* monta a rodada: 4 ideias, 3 perguntas cada, sempre trocando de idioma. So entra o que ja foi visto em algum dos idiomas */
const PG_MOLDE=[['ler','dizer','falar'],['ouvir','dizer','trio'],['ouvir','dizer','falar'],['ler','dizer','trio']];
const pgCabe=(i,ls)=>!pgFrase(i)&&ls.every(l=>i[l].length<17&&i[l].split(/[\s-]/).every(w=>w.length<13));
function pgPlano(ls){const h=dia(0),vs={};Object.keys(S.r).forEach(k=>{const p=k.split(':');if(ls.includes(p[0])&&item(p[1]))(vs[p[1]]=vs[p[1]]||[]).push(p[0])});
 /* na frente: o que ja apareceu em mais idiomas e o que esta na hora de rever */
 const peso=k=>vs[k].length+(vs[k].some(l=>S.e[l+':'+k]||S.r[l+':'+k][1]<=h)?1.5:0)+Math.random()*2,ks=Object.keys(vs).map(k=>[peso(k),item(k)]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 const us=[],conta={};let ant=null;ls.forEach(l=>conta[l]=Math.random()*.5);if(!ks.length)return[];
 const tira=f=>{const livre=ks.filter(i=>!us.some(x=>x===i||x.pt==i.pt)),i=livre.find(f)||livre[0]||mist(ks)[0];us.push(i);return i};
 const vez=(cs,evita)=>{const o=cs.filter(l=>l!=ant),b=o.filter(l=>!evita.includes(l)),v=(b.length?b:o.length?o:cs).slice().sort((a,b)=>conta[a]-conta[b])[0];conta[v]++;ant=v;return v};
 const q=[];PG_MOLDE.forEach(m=>{const i=tira(m[2]=='trio'?x=>pgCabe(x,ls):pgFrase),ja=[];
  m.forEach(t=>{const e={t,i};
   if(t=='trio'){const n=Math.min(3,ls.length),tl=ls.slice().sort((a,b)=>conta[a]-conta[b]).slice(0,n),os=[],igual=(x,y)=>x.pt==y.pt||tl.some(l=>norm(x[l],l)==norm(y[l],l));
    if(pgCabe(i,tl))for(const x of mist(ks))if(os.length<(n<3?2:1)&&pgCabe(x,tl)&&![i,...os].some(y=>igual(x,y)))os.push(x);
    if(os.length<(n<3?2:1))e.t='falar';else{e.ls=IDIOMAS.map(l=>l.id).filter(l=>tl.includes(l));e.o=os;e.e=mist([i,...os].flatMap(x=>e.ls.map(l=>({l,i:x}))));e.ls.forEach(l=>conta[l]++);ant=null}}
   if(e.t=='falar'){const a=vez(ls,[]),b=vez(ls,[a]);e.ls=[a,b]}
   if(e.t=='ouvir'){const cs=ls.filter(l=>l!=ant&&pgVoz(l)&&ls.every(o=>o==l||norm(i[o],o)!=norm(i[l],l))),v=cs.filter(l=>vs[i.k].includes(l));if(cs.length)e.l=vez(v.length?v:cs,[]);else e.t='ler'}
   if(e.t=='ler'){const v=vs[i.k].filter(l=>l!=ant);e.l=vez(v.length?v:ls,[])}
   if(e.t=='dizer')e.l=vez(ls,ja);
   if(e.l)ja.push(e.l);q.push(e)})});return q}
function pgComeca(ls){const q=pgPlano(ls);if(!q.length)return;pol={ls,q,x:0,pts:0,tot:0,er:[],mudo:0,ra:[],vivo:1};lic={u:-1,n:-1,q:[],x:0,tot:q.length,fez:0,t1:0,c1:0,er:[],vi:[]};tela='poli';pgPasso()}
const pgN=v=>document.documentElement.classList.toggle('pg-n',v);
/* cor da tela: a do idioma l; neutro = ainda nao da pra saber, ou sao varios */
function pgCor(l,neutro){L=pgIdi(l);tema0();pgN(!!neutro)}
const pgTag=(l,feito)=>`<span class="pg-tag${l?' l-'+l:' pg-qual'}">${l?(feito?icone('certo'):emblema(l))+pgIdi(l).nome:'Idioma'}</span>`,pgTags=h=>`<div class="pg-tags">${h}</div>`;
/* rastro: como a mesma ideia ja apareceu nos outros idiomas */
const pgRastro=fora=>{const r=pol.ra.filter(l=>!fora.includes(l)).slice(-2);return r.length?`<div class="pg-ra">${r.map(l=>`<p class="l-${l}" lang="${l}">${pol.q[pol.x].i[l]}</p>`).join('')}</div>`:''};
function pgTela(h,pe,fx){moldura(h,pe,fx);const x=$('#x');x.onclick=sairPoli;x.setAttribute('aria-label','Parar o treino')}
const pgAnota=(l,i,ok)=>{pgEm(l,()=>anotaJogo(i,ok));if(!ok&&!pol.er.some(x=>x.l==l&&x.i===i))pol.er.push({l,i})};
function pgFim(ok,certa,extra){pol.tot++;if(ok){pol.pts++;estica()}bip(ok);rodape(faixa(ok?1:0,certa,extra),ok?'certo':'erro');$('#ok').onclick=uma(pgSegue)}
function pgSegue(){if(!pol||!pol.vivo)return;const e=pol.q[pol.x],p=pol.q[pol.x+1];pol.ra=p&&p.i===e.i?[...new Set([...pol.ra,...(e.ls||[e.l])])]:[];pol.x++;pgPasso()}
function pgPasso(){const e=pol.q[pol.x];paraOuvir();lic.fez=lic.x=pol.x;if(!e)return fimPoli();
 if(e.t=='ouvir'&&!pgVoz(e.l))e.t='ler';if(e.t=='falar'&&pol.mudo){e.t='dizer';e.l=e.ls[0];delete e.ls}
 ({ler:pgOp,dizer:pgOp,ouvir:pgOuve,falar:pgFala,trio:pgTrio})[e.t](e)}
/* quatro opcoes, primeiro as do mesmo tema e as que a pessoa ja viu; so completa com outras se faltar */
function pgOpcoes(i,campo){const v=new Set(Object.keys(S.r).filter(k=>pol.ls.includes(k.split(':')[0])).map(k=>k.split(':')[1])),u=i.k.split('.')[0],t=UNIDADES.flatMap(x=>x.itens).filter(x=>pgFrase(x)==pgFrase(i)),r=[i],nota=x=>(v.has(x.k)?2:0)+(x.k.split('.')[0]==u?1:0);
 for(const x of mist(t).sort((a,b)=>nota(b)-nota(a)))if(r.length<4&&!r.some(y=>y.pt==x.pt||norm(y[L.id],L.id)==norm(x[L.id],L.id)))r.push(x);
 return mist(r).map(x=>({v:x[campo],c:x===i}))}
/* escolher a traducao, nos dois sentidos. sub: segunda parte da pergunta de ouvir (acertou ou nao o idioma) */
function pgOp(e,sub){pgCor(e.l);const i=e.i,t=i[e.l],diz=e.t=='dizer',o=pgOpcoes(i,diz?e.l:'pt'),certa=diz?t:i.pt,extra=diz?i.pt:t;
 pgTela(`${pgRastro([e.l])}${pgTags(pgTag(e.l))}<p class="ped">${sub==null?diz?`Como se diz em ${pgNm(e.l)}?`:'O que quer dizer?':sub?'Isso mesmo. E o que quer dizer?':`Era ${pgNm(e.l)}. E o que quer dizer?`}</p><div class="alvo" lang="${diz?'pt':e.l}">${diz?i.pt:t}</div>${diz?'':btOuve()}${opsH(o)}`,'',faixa(-1,certa,extra));
 if(!diz)ligaOuve(t);if(!diz&&sub==null)falar(t);
 const bs=[...app.querySelectorAll('.op')];bs.forEach((b,n)=>{if(o[n].c)b.dataset.c=1;b.onclick=uma(()=>{bs.forEach((y,m)=>{y.onclick=null;const c=o[m].c?'certo':m==n?'erro':'fora';y.classList.add(c);if(c!='fora')sinal(y,c=='certo'?'certo':'errado')});if(diz)falar(t);const ok=o[n].c;pgAnota(e.l,i,ok);pgFim(ok&&sub!==false,certa,extra)})})}
/* ouvir sem saber o idioma: a tela so ganha cor depois da resposta */
function pgOuve(e){pgCor(e.l,1);const t=e.i[e.l],so=[e.l,...mist(pol.ls.filter(l=>l!=e.l&&norm(e.i[l],l)!=norm(t,e.l))).slice(0,3)],o=IDIOMAS.map(l=>l.id).filter(l=>so.includes(l));
 pgTela(`${pgTags(pgTag())}<p class="ped">Escuta. Que idioma é este?</p><div class="escuta"><button class="grande ou" id="o1" aria-label="Ouvir">${SOM}</button><button class="ouve" id="o2">Devagar</button></div><div class="ops pg-ids">${o.map(l=>`<button class="op l-${l}" data-l="${l}"${l==e.l?' data-c="1"':''}>${emblema(l)}${pgIdi(l).nome}</button>`).join('')}</div>`,'','');
 ligaOuve(t);falar(t);app.querySelectorAll('.pg-ids .op').forEach(b=>b.onclick=uma(()=>{const ok=b.dataset.l==e.l;bip(ok);pgOp(e,ok)}))}
/* a mesma ideia em voz alta num idioma e depois no outro */
function pgFala(e,p=0,falhou=0){const l=e.ls[p],i=e.i,t=i[l],diz='Toca no microfone e fala.';let n=0;pgCor(l);
 const certa=e.ls.map(x=>i[x]).join(' / ');
 pgTela(`${pgRastro(p?[l]:e.ls)}${pgTags(e.ls.map((x,k)=>k>p?`<span class="pg-tag pg-dep">${pgIdi(x).nome}</span>`:pgTag(x,k<p)).join(''))}<p class="ped">${p?'Agora a mesma ideia':'Fala em voz alta'} em ${pgNm(l)}</p><div class="alvo" lang="${l}">${t}</div><p class="trad">${i.pt}</p>${btOuve()}<div class="aviva"><p class="ouvi" aria-live="polite">${diz}</p></div><button class="grande mic" id="mic" aria-label="Falar">${MIC}</button>`,'<button class="bt leve" id="pula">Agora não posso falar</button>',p?faixa(-1,certa,i.pt):'');
 ligaOuve(t);falar(t);
 const vai=ok=>{pgAnota(l,i,ok);if(!p){bip(ok);pol.ra=[...new Set([...pol.ra,l])];return pgFala(e,1,!ok)}pgFim(ok&&!falhou,certa,i.pt)};
 /* pular nao conta como erro; daqui pra frente as perguntas de falar viram de escolher */
 $('#pula').onclick=uma(()=>{paraOuvir();if(n>2)return vai(false);pol.mudo=1;pgSegue()});
 $('#mic').onclick=()=>{const m=$('#mic'),o=$('.ouvi');if(m.classList.contains('ativo')){paraOuvir();m.classList.remove('ativo');o.textContent=diz;return}
  m.classList.add('ativo');o.textContent='Escutando…';ouvir((x,er)=>{if(!m.isConnected||!pol||!pol.vivo)return;m.classList.remove('ativo');if(er){o.textContent=er;return}
   const v=x.map(y=>[parecido(t,y,l),y]).sort((a,b)=>b[0]-a[0])[0]||[0,''];if(passou(t,v[0])){m.disabled=true;if(p){o.style.height=o.offsetHeight+'px';o.textContent='';m.classList.add('li-ok');m.innerHTML=icone('certo')}return vai(true)}
   n++;bip(0);o.innerHTML=`O celular entendeu: <b>${esc(v[1])}</b><br>Ouve de novo e tenta outra vez.`;if(n==3)$('#pula').textContent='Seguir e revisar depois'})}}
/* a mesma palavra, uma ficha de cada idioma */
function pgTrio(e){const n=e.ls.length,cert=x=>e.ls.map(l=>x[l]).join(', ');pgCor(e.ls[0],1);
 pgTela(`<p class="ped">Junta ${n} fichas que dizem a mesma coisa, uma de cada idioma</p><div class="pg-fs">${e.e.map((f,k)=>`<button class="op pg-f l-${f.l}" data-k="${k}" data-i="${f.i.k}" data-l="${f.l}" aria-pressed="false"><span>${pgIdi(f.l).nome}</span><b lang="${f.l}">${f.i[f.l]}</b></button>`).join('')}</div>`,'','');
 /* a resposta pode ser qualquer uma das palavras: reserva o lugar da faixa mais alta, e depois a sobra fica em branco pra nada pular */
 let fx='',mx=-1;[e.i,...e.o].forEach(x=>{const f=faixa(-1,cert(x),x.pt);lic.fx=f;desce();const m=parseFloat($('.meio').style.marginBottom);if(m>mx){mx=m;fx=f}});lic.fx=fx;desce();
 const bs=[...app.querySelectorAll('.pg-f')],s={},poe=(b,v)=>{b.classList.toggle('sel',v);b.setAttribute('aria-pressed',v)};
 bs.forEach(b=>b.onclick=uma(()=>{const f=e.e[b.dataset.k];if(s[f.l]==b){delete s[f.l];poe(b,false);return}if(s[f.l])poe(s[f.l],false);s[f.l]=b;poe(b,true);pgEm(f.l,()=>falar(f.i[f.l]));
  if(Object.keys(s).length<n)return;
  const es=e.ls.map(l=>e.e[s[l].dataset.k]),ct=x=>es.filter(y=>y.i===x).length,alvo=es.map(y=>y.i).sort((a,b)=>ct(b)-ct(a))[0],ok=ct(alvo)==n;
  bs.forEach(y=>{y.onclick=null;const g=e.e[y.dataset.k],c=g.i===alvo?'certo':y.classList.contains('sel')?'erro':'fora';y.classList.remove('sel');y.classList.add(c);if(c!='fora')sinal(y,c=='certo'?'certo':'errado')});
  es.forEach(y=>pgAnota(y.l,alvo,y.i===alvo));const pe=$('.pe'),m=$('.meio'),alto=parseFloat(m.style.marginBottom)+pe.getBoundingClientRect().height;pgFim(ok,cert(alvo),alvo.pt);m.style.marginBottom=Math.max(0,alto-pe.getBoundingClientRect().height)+'px'}))}
const pgLinha=(l,i)=>`<button class="fr l-${l}" data-l="${l}" data-t="${esc(i[l])}"><div><b lang="${l}">${i[l]}</b><span>${pgIdi(l).nome}: ${i.pt}</span></div><span class="som">${SOM}</span></button>`;
function fimPoli(){const g=pol,er=g.er.slice(0,4),ls=g.ls;marcaTempo();g.vivo=0;treinou();if(g.tot)S.pr=[g.pts,g.tot,dia(0)];marcaTempo();salva();pgCor(ls[0],1);scrollTo(0,0);
 /* sem erro, mostra uma ideia lado a lado nos idiomas do treino */
 const i=g.q[0].i,ver=er.length?er:ls.slice(0,4).map(l=>({l,i})),tx=!g.tot?'':g.pts==g.tot?'Tu acertou tudo.':`Tu acertou ${g.pts} de ${g.tot}.`;
 app.innerHTML=`<section class="lic"><div class="fim pg-fim"><div class="pg-tags">${ls.map(l=>pgTag(l)).join('')}</div><h1>Treino feito</h1>${tx?`<p>${tx}</p>`:''}<div class="olha"><h2>${er.length?'Pra olhar de novo':'A mesma ideia, lado a lado'}</h2><div class="li-lista">${ver.map(x=>pgLinha(x.l,x.i)).join('')}</div></div></div><div class="pe"><button class="bt" id="ok">Treinar de novo</button><button class="bt leve" id="vt">Voltar</button></div></section>`;
 app.querySelectorAll('.fr').forEach(b=>b.onclick=()=>pgEm(b.dataset.l,()=>falar(b.dataset.t)));$('#ok').onclick=uma(()=>pgComeca(ls));$('#vt').onclick=uma(pgSai)}
const pgCala=()=>{if(A)A.calar();else if('speechSynthesis' in window)speechSynthesis.cancel()};
function pgSai(){marcaTempo();if(pol)pol.vivo=0;pol=null;paraOuvir();pgCala();pgN(false);L=pgIdi(S.u)||null;aba=pgAba?'poliglota':'licoes';if(L)idioma();else casa();scrollTo(0,0)}
/* X e botao voltar do celular: mesma folha dos jogos */
function sairPoli(){if(!pol||!pol.vivo)return pgSai();const m=$('.mic.ativo');if(m)m.click();pgCala();abre('<h2>Parar o treino?</h2><p>Esta rodada não fica guardada.</p><button class="bt" id="fc">Continuar</button><button class="bt leve" id="sr">Parar</button>');$('#fc').onclick=fecha;$('#sr').onclick=()=>{fecha();pgSai()}}
{const v=window.voltar;window.voltar=()=>{let r=1;if(!folha.className&&tela=='poli')sairPoli();else r=v();marcaTempo();return r}}
