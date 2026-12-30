const $=s=>document.querySelector(s),app=$('#app'),folha=$('#folha'),A=window.Android;
const SOM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>';
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mist=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ob=x=>!!x&&typeof x=='object'&&!Array.isArray(x),ehDia=x=>typeof x=='string'&&/^\d{4}-\d\d-\d\d$/.test(x);
let S={p:{},e:{},d:[]};try{const g=JSON.parse(localStorage.getItem('carimbo')||'{}');if(ob(g))S=Object.assign(S,g)}catch(e){}
/* dado estragado sai sozinho, sem levar junto o resto do progresso */
if(!ob(S.p))S.p={};if(!ob(S.e))S.e={};S.d=Array.isArray(S.d)?S.d.filter(ehDia):[];
for(const l in S.p){if(!ob(S.p[l])){delete S.p[l];continue}for(const u in S.p[l]){const p=S.p[l][u];if(!ob(p)||!Array.isArray(p.l)){delete S.p[l][u];continue}p.l=[0,1,2].map(i=>p.l[i]?1:0);if(!ehDia(p.dt))delete p.dt}}
if(ob(S.r)){for(const k in S.r){const r=S.r[k];if(!Array.isArray(r)||![0,1,2,3,4].includes(r[0])||!ehDia(r[1]))delete S.r[k]}}else delete S.r;
const salva=()=>{try{localStorage.setItem('carimbo',JSON.stringify(S))}catch(e){}};
const diaS=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function seguidos(){let n=0,d=new Date();if(!S.d.includes(diaS(d)))d.setDate(d.getDate()-1);while(S.d.includes(diaS(d))){n++;d.setDate(d.getDate()-1)}return n}
const prog=(l,u)=>{const t=S.p[l]=S.p[l]||{},p=t[u]=t[u]||{};p.l=p.l||[0,0,0];return p};
const feito=(l,u)=>prog(l,u).l.every(x=>x);
const dia=n=>{const d=new Date();d.setDate(d.getDate()+n);return diaS(d)},br=d=>d.split('-').reverse().join('/');
/* S.r: 'en:0.3' -> [nivel, dia de rever]. Quem ja usava o app entra com um tema por dia, a partir de hoje */
const PRAZO=[1,3,7,16,35];
if(!S.r){S.r={};for(const l in S.p){let d=0;UNIDADES.forEach((x,u)=>{const f=(S.p[l][u]||{}).l||[],k=x.itens.filter((_,i)=>f[2]||f[i<6?0:1]);k.forEach(i=>S.r[l+':'+i.k]=[0,dia(d)]);if(k.length)d++})}salva()}
const temaP=l=>UNIDADES.findIndex((_,u)=>!feito(l,u)),licaoP=(l,u)=>prog(l,u).l.findIndex(x=>!x);
const carimbos=l=>UNIDADES.filter((_,u)=>feito(l,u)).length;
let L=null,tela='casa',aba='licoes',lic=null,busca='';
const abreL=id=>{L=IDIOMAS.find(x=>x.id==id);S.u=id;busca='';salva();tema0()};
/* tema */
const midia=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
const escuro=()=>S.t=='e'||(S.t!='c'&&(A&&A.escuro?A.escuro():!!(midia&&midia.matches)));
function tema0(){const e=escuro(),r=document.documentElement;r.classList.toggle('esc',e);if(L){r.style.setProperty('--b',e?L.corE:L.cor);r.style.setProperty('--c',e?L.luz:L.cor)}else{r.style.removeProperty('--b');r.style.removeProperty('--c')}if(A&&A.tema)A.tema(e)}
window.onTema=()=>{tema0();if(tela=='casa')casa()};if(midia&&midia.addEventListener)midia.addEventListener('change',onTema);
function aparencia(){abre('<h2>Aparência</h2><p>Escolhe como o app fica.</p>'+[['','Igual ao celular'],['c','Claro'],['e','Escuro']].map(([k,n])=>`<button class="li" data-k="${k}">${n}<span>${(S.t||'')==k?'Em uso':''}</span></button>`).join(''));folha.querySelectorAll('.li').forEach(b=>b.onclick=()=>{S.t=b.dataset.k;salva();fecha();onTema()})}
/* voz */
const temVoz=()=>A?A.voz(L.loc)>0:'speechSynthesis' in window;
function falar(t,devagar){if(!temVoz())return;if(A)return A.falar(t,L.loc,devagar?.55:.92);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=L.loc;u.rate=devagar?.55:.92;speechSynthesis.speak(u)}
let ac;function bip(ok){try{ac=ac||new AudioContext();[ok?620:260,ok?930:200].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17)})}catch(e){}if(!ok&&A)A.vibrar(40)}
const ERRO={2:'O reconhecimento de voz precisa de internet. Confere a conexão.',1:'O reconhecimento de voz precisa de internet. Confere a conexão.',6:'Não ouvi nada. Toca no microfone e fala logo em seguida.',7:'Não deu pra entender. Fala mais perto do celular.',8:'O microfone ainda está ocupado. Espera um segundo e tenta de novo.',9:'O app está sem permissão de microfone. Libera nas configurações do celular.',12:'Este celular não reconhece fala neste idioma.',13:'Falta baixar este idioma no app Google do celular.',99:'Este celular não tem reconhecimento de voz. Instala ou atualiza o app Google.'};
let aoOuvir=null;
window.onFala=l=>{const f=aoOuvir;aoOuvir=null;f&&f(l,null)};
window.onFalaErro=c=>{const f=aoOuvir;aoOuvir=null;f&&f(null,ERRO[c]||'O microfone falhou. Tenta de novo.')};
/* roda tambem ao voltar pro app: redesenha sem perder rolagem; em Frases so se a voz mudou, pra nao fechar o teclado */
window.onVozes=()=>{const y=scrollY;if(tela=='casa')casa();else if(tela=='idioma'&&L&&!(aba=='frases'&&!$('.aviso')==temVoz()))idioma();else return;scrollTo(0,y)};
let rec;function ouvir(cb){aoOuvir=cb;if(A){A.calar();return A.ouvir(L.loc)}const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return onFalaErro(99);rec=new R();rec.lang=L.loc;rec.maxAlternatives=5;rec.onresult=e=>onFala([...e.results[0]].map(x=>x.transcript));rec.onerror=e=>onFalaErro({'no-speech':6,network:2,'not-allowed':9}[e.error]||5);rec.onend=()=>aoOuvir&&onFalaErro(7);rec.start()}
function paraOuvir(){aoOuvir=null;if(A)A.pararOuvir();else if(rec)try{rec.abort()}catch(e){}}
function norm(s,l){s=s.toLowerCase().replace(/ı/g,'i').replace(/ß/g,'ss').replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 if(l=='en')s=s.replace(/\bone hundred\b/g,'100').replace(/\b(\d+) 00\b/g,'$1 o clock');if(l=='fr')s=s.replace(/\b(\d+) ?h\b/g,'$1 heures');
 const w=NUM[l].split(' ');return s.split(' ').map(x=>{const i=w.indexOf(x);return i<0?x:NV[i]}).join(' ')}
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]}
function parecido(alvo,ouviu,l){const a=norm(alvo,l),b=norm(ouviu,l);if((' '+b+' ').includes(' '+a+' '))return 1;const x=a.replace(/ /g,''),y=b.replace(/ /g,'');return 1-lev(x,y)/Math.max(x.length,y.length,1)}
const passou=(alvo,n)=>n>=(alvo.length<5?.99:.75);
/* telas */
function casa(){tela='casa';L=null;tema0();const n=seguidos(),t=IDIOMAS.reduce((a,l)=>a+carimbos(l.id),0),tt=`${t} ${t==1?'carimbo':'carimbos'}.`,cor=l=>escuro()?l.corE:l.cor;
 const g=guardada(),l=g?g.l:IDIOMAS.find(x=>x.id==S.u);let bt='',ir;
 if(l){const m=l.nome.toLowerCase(),r=rever(l.id).length,p=temaP(l.id);let a,b='';
  if(g){a='Continuar a lição';b=`${l.nome}, ${g.lic.u<0?'Revisão':UNIDADES[g.lic.u].nome.pt}`;ir=()=>retoma(g)}
  else if(r){a=`Revisar ${r} de ${m}`;ir=()=>{abreL(l.id);aba='revisar';comeca(-1,3)}}
  else{a='Seguir no '+m;b=p<0?'Todos os temas completos':UNIDADES[p].nome.pt;ir=()=>{abreL(l.id);aba='licoes';if(p<0){idioma();scrollTo(0,0)}else comeca(p,licaoP(l.id,p))}}
  bt=`<button class="bt seg" id="sg" style="background:${cor(l)}">${a}${b?`<span>${b}</span>`:''}</button>`}
 app.innerHTML=`<header class="topo"><div class="marca"><img src="logo.png" alt=""><h1>GuFala</h1><button class="tm" id="tm" aria-label="Aparência"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg></button></div><p>${n?(n==1?'Tu treinou 1 dia seguido.':`Tu treinou ${n} dias seguidos.`)+(t?' Já tem '+tt:''):t?'Tu já tem '+tt:'Escolhe um idioma. Cada tema completo vira um carimbo.'}</p>${A&&A.nova&&A.nova()?'<button class="bt" id="nv" style="margin-top:14px;background:var(--no)">Atualizar o app</button>':''}${bt}</header><nav class="capas">${IDIOMAS.map(l=>`<button class="capa" style="background:${cor(l)}" data-l="${l.id}"><b>${l.oi}</b><span>${l.nome}</span><i>${carimbos(l.id)} de ${UNIDADES.length}</i></button>`).join('')}</nav>`;
 $('#tm').onclick=aparencia;if($('#nv'))$('#nv').onclick=()=>A.atualizar();if(bt)$('#sg').onclick=ir;app.querySelectorAll('.capa').forEach(b=>b.onclick=()=>{abreL(b.dataset.l);aba='licoes';idioma();scrollTo(0,0)})}
const FORMAS=['50%','10px','50%/38%','26px 4px','6px'];
/* n: licoes feitas, quando o carimbo ainda esta se formando */
function carimbo(u,cl='',n=0){const p=prog(L.id,u);return `<div class="car ${n?'forma f'+n:cl}" style="--r:${[-7,5,-4,8,-9,3][u%6]}deg;--f:${FORMAS[u%5]}"><b>${UNIDADES[u].nome[L.id]}</b><span>${n?n+' de 3':p.dt?br(p.dt):''}</span></div>`}
function idioma(){tela='idioma';tema0();const nr=rever().length;
 let c='';
 if(aba=='licoes'){const px=UNIDADES.findIndex((_,u)=>!feito(L.id,u));
  c='<div class="pag">'+UNIDADES.map((x,u)=>{const n=prog(L.id,u).l.filter(Boolean).length;return feito(L.id,u)?`<button class="vaga feito" data-u="${u}" aria-label="${x.nome.pt}, completo">${carimbo(u)}<span>${x.nome.pt}</span></button>`:`<button class="vaga ${u==px?'prox':''}" data-u="${u}"><b>${x.nome.pt}</b><span>${n?n+' de 3 lições':u==px?(u?'Seguir por aqui':'Começar por aqui'):'3 lições'}</span></button>`}).join('')+'</div>'}
 if(aba=='frases')c=`<div class="lista"><input class="busca" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Procurar em português ou ${L.nome.toLowerCase()}" aria-label="Procurar em português ou ${L.nome.toLowerCase()}" value="${esc(busca)}"><div class="fila">${UNIDADES.map((x,u)=>`<button data-h="${u}">${x.nome.pt}</button>`).join('')}</div><p class="nota">Toca numa linha pra ouvir. As frases estão na forma masculina.</p><p class="nota" id="nada" hidden>Não achei. Tenta outra palavra.</p>`+UNIDADES.map((x,u)=>`<section id="t${u}"><h2>${x.nome.pt}</h2>`+x.itens.map(i=>`<div class="lin">${linha(i)}</div>`).join('')+'</section>').join('')+'</div>';
 if(aba=='revisar'){const ds=Object.keys(S.r).filter(k=>k.startsWith(L.id+':')&&item(k.split(':')[1])).map(k=>S.r[k][1]).sort(),um=ds[0]!=ds[1];
  c=nr?`<div class="vazio"><p>Tem ${nr} pra revisar hoje. ${nr==1?'Leva um minuto.':'Leva uns minutos.'}</p><button class="bt" id="rev">Revisar agora</button></div>`:`<div class="vazio"><p>${ds.length?`Nada pra revisar hoje. ${um?'A próxima volta':'As próximas voltam'} em ${br(ds[0]).slice(0,5)}.`:'Faz a primeira lição. Depois, o que tu aprendeu volta aqui pra não esquecer.'}</p></div>`}
 app.innerHTML=`<header class="cab"><button class="volta">‹ Idiomas</button><h1>${L.nome}</h1><p>${carimbos(L.id)} de ${UNIDADES.length} carimbos</p></header><nav class="abas">${[['licoes','Lições'],['frases','Frases'],['revisar','Revisar'+(nr?` (${nr})`:'')]].map(([k,n])=>`<button data-a="${k}" class="${aba==k?'on':''}">${n}</button>`).join('')}</nav>${temVoz()?'':`<div class="aviso">O celular ainda não tem a voz em ${L.nome.toLowerCase()}. ${A?'<button id="bx">Baixar a voz</button>':''}</div>`}${c}`;
 $('.volta').onclick=casa;if($('#bx'))$('#bx').onclick=()=>A.baixarVoz();if($('#rev'))$('#rev').onclick=()=>comeca(-1,3);
 app.querySelectorAll('.abas button').forEach(b=>b.onclick=()=>{aba=b.dataset.a;busca='';idioma();scrollTo(0,0)});
 app.querySelectorAll('.vaga').forEach(b=>b.onclick=uma(()=>tema(+b.dataset.u)));
 if(aba=='frases')frases()}
const linha=i=>`<button class="fr" data-t="${esc(i[L.id])}"><div><b>${i[L.id]}</b><span>${i.pt}</span></div><span class="som">${SOM}</span></button>`;
/* sem acento nem maiuscula; o apostrofo vale como espaco ou como nada ("j'ai" = "j ai" = "jai") */
const limpa=s=>s.toLowerCase().replace(/ı/g,'i').replace(/ß/g,'ss').replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const junta=s=>s.replace(/[^a-z0-9]+/g,' ').trim(),chave=s=>junta(limpa(s))+'|'+junta(limpa(s).replace(/['’]/g,''));
function frases(){const bu=$('.busca'),ls=[...app.querySelectorAll('.lin')],its=UNIDADES.flatMap(x=>x.itens).map(i=>chave(i.pt)+'|'+chave(i[L.id])),dv=document.createElement('button');dv.className='ouve dev';dv.textContent='Devagar';
 const filtra=()=>{busca=bu.value;const q=junta(limpa(busca));let n=0;ls.forEach((x,k)=>{x.hidden=!its[k].includes(q);if(!x.hidden)n++});app.querySelectorAll('.lista section').forEach(x=>x.hidden=!x.querySelector('.lin:not([hidden])'));$('.fila').hidden=$('.nota').hidden=!!q;$('#nada').hidden=n>0};
 bu.oninput=filtra;bu.onkeydown=ev=>{if(ev.key=='Enter')bu.blur()};filtra();
 app.querySelectorAll('.fila button').forEach(b=>b.onclick=()=>scrollTo(0,scrollY+$('#t'+b.dataset.h).getBoundingClientRect().top-$('.abas').offsetHeight));
 /* um so botao Devagar, que muda de linha; a rolagem compensa a linha que fechou acima */
 ls.forEach(x=>{const b=x.firstChild;b.onclick=()=>{falar(b.dataset.t);if(!temVoz()||dv.parentNode==x)return;const y=x.getBoundingClientRect().top;x.append(dv);dv.onclick=()=>falar(b.dataset.t,1);scrollBy(0,x.getBoundingClientRect().top-y)}})}
function abre(h){folha.innerHTML=`<div class="cx">${h}</div>`;folha.className='on'}
const fecha=()=>folha.className='';folha.onclick=e=>e.target==folha&&fecha();
function tema(u){const P=prog(L.id,u),p=P.l,n=['Palavras',u==2?'Mais números':'Frases','Prova do carimbo'],px=licaoP(L.id,u),g=guardada(),par=i=>g&&g.l==L&&g.lic.u==u&&g.lic.n==i;
 abre(`<h2>${UNIDADES[u].nome.pt}</h2><p>${px<0?`${P.dt?`Carimbo de ${br(P.dt)}`:'Tema completo'}. Treina de novo quando quiser.`:'Faz as três lições pra ganhar o carimbo.'}</p>${n.map((x,i)=>`<button class="li lt ${i==px?'vai':''}" data-i="${i}">${x}<span>${par(i)?'Continuar':p[i]?'Repetir':'Começar'}</span></button>`).join('')}`);
 folha.querySelectorAll('.li').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;fecha();par(i)?retoma(g):comeca(u,i)})}
const item=k=>{const[u,i]=k.split('.');return(UNIDADES[u]||{itens:[]}).itens[i]};
/* o que revisar hoje: erros primeiro, depois os vencidos do mais antigo pro mais novo */
function rever(l=L.id){const h=dia(0),meu=k=>k.startsWith(l+':')&&item(k.split(':')[1]),v=Object.keys(S.r).filter(k=>meu(k)&&S.r[k][1]<=h).sort((a,b)=>S.r[a][1]<S.r[b][1]?-1:S.r[a][1]>S.r[b][1]?1:0);
 return[...new Set([...Object.keys(S.e).filter(meu),...v])].slice(0,12).map(k=>item(k.split(':')[1]))}
/* anota a resposta de um item; so a primeira tentativa na licao mexe no prazo */
function marca(i,ok){const k=L.id+':'+i.k,r=S.r[k];
 if(!ok){S.e[k]=1;if(!lic.er.includes(i.k))lic.er.push(i.k)}else if(lic.n==3&&!lic.er.includes(i.k))delete S.e[k];
 if(lic.vi.includes(i.k))return;lic.vi.push(i.k);
 if(!ok||!r)S.r[k]=[0,dia(1)];else if(r[1]<=dia(0)){const n=Math.min(4,r[0]+1);S.r[k]=[n,dia(PRAZO[n])]}}
/* licao guardada pra continuar depois; d=1 quando a pergunta atual ja foi respondida */
function guarda(d){S.a={l:L.id,u:lic.u,n:lic.n,x:lic.x+d,fez:Math.min(lic.tot,lic.fez+d),tot:lic.tot,t1:lic.t1,c1:lic.c1,pul:lic.pul,er:lic.er,vi:lic.vi,q:lic.q.map(e=>e.g?[e.t,e.g.map(i=>i.k)]:[e.t,e.i.k,e.v||0])};salva()}
function guardada(){if(!S.a)return null;try{const a=S.a,l=IDIOMAS.find(x=>x.id==a.l),ok=x=>{if(!x)throw 0;return x},it=k=>ok(item(k));
  ok(l&&(a.n===3?a.u===-1:[0,1,2].includes(a.n)&&UNIDADES[a.u])&&[a.x,a.fez,a.tot,a.t1,a.c1].every(x=>Number.isInteger(x)&&x>=0)&&a.tot&&a.q.length&&a.x<=a.q.length);[...a.er,...a.vi].forEach(it);
  return{l,lic:{u:a.u,n:a.n,x:a.x,fez:a.fez,tot:a.tot,t1:a.t1,c1:a.c1,pul:a.pul?1:0,er:[...a.er],vi:[...a.vi],q:a.q.map(([t,k,v])=>{if(t=='pares'){ok(k.length==4);return{t,g:k.map(it)}}ok(['novo','ler','escrever','escutar','montar','falar'].includes(t));return{t,i:it(k),v}})}}}
 catch(e){delete S.a;salva();return null}}
function retoma(g){abreL(g.l.id);aba=g.lic.u<0?'revisar':'licoes';lic=g.lic;tela='licao';passo()}
/* licoes */
const palavras=t=>t.replace(/ ([?!])/g,'$1').split(' ');
const podeMontar=i=>palavras(i[L.id]).length>=3;
function tipoPara(i,n){const v=temVoz();if(podeMontar(i)&&n%2==0)return'montar';return['ler','escrever',v?'escutar':'ler'][n%3]}
/* licao de frases: um tipo por posicao; numeros e as outras licoes seguem o tipoPara */
const TF=['montar','escutar','montar','escrever','montar','ler'];
function tipoFrase(i,x){const t=TF[x];return t=='montar'&&!podeMontar(i)||t=='escutar'&&!temVoz()?'ler':t}
function comeca(u,n){let q=[];const its=u<0?mist(rever()):UNIDADES[u].itens;
 if(n<2){const g=its.slice(n*6,n*6+6),tp=(i,x)=>n&&u!=2?tipoFrase(i,x):tipoPara(i,n&&x%2?x-1:x);for(let i=0;i<6;i+=2){q.push({t:'novo',i:g[i]},{t:'novo',i:g[i+1]},{t:tp(g[i],i),i:g[i]},{t:tp(g[i+1],i+1),i:g[i+1]})}
  q.push({t:'pares',g:mist(g).slice(0,4)});mist(g).slice(0,2).forEach(i=>q.push({t:'falar',i}))}
 else{q=mist(its).map((i,x)=>({t:tipoPara(i,x),i}));mist(its).slice(0,3).forEach((i,x)=>q.splice(3+x*4,0,{t:'falar',i}))}
 if(!q.length)return idioma();
 lic={u,n,q,x:0,tot:q.length,fez:0,t1:0,c1:0,pul:0,er:[],vi:[]};tela='licao';passo()}
function sair(){abre('<h2>Parar por agora?</h2><p>A lição fica guardada. Tu pode seguir depois.</p><button class="bt" id="fc">Continuar a lição</button><button class="bt leve" id="sr">Parar</button>');$('#fc').onclick=fecha;$('#sr').onclick=()=>{fecha();paraOuvir();idioma();scrollTo(0,0)}}
/* fx: o que o rodape vai mostrar depois da resposta; a altura disso fica reservada desde o comeco */
function moldura(h,pe,fx){lic.fx=fx;app.innerHTML=`<section class="lic"><div class="barra"><button id="x" aria-label="Parar a lição">×</button><div class="trilho"><i style="width:${lic.fez/lic.tot*100}%"></i></div></div><div class="meio">${h}</div><div class="pe">${pe}</div></section>`;$('#x').onclick=sair;scrollTo(0,0);desce()}
/* o conteudo encosta embaixo, perto do dedao; se nao couber, a tela fica mais apertada */
function desce(){const s=$('.lic'),m=$('.meio'),pe=$('.pe');if(!m)return;
 const mede=()=>{let r=0;if(lic.fx){const q=document.createElement('div');q.className='pe';q.style.cssText='position:absolute;visibility:hidden;left:0;right:0;margin:0';q.innerHTML=lic.fx;s.append(q);r=q.getBoundingClientRect().height;q.remove()}m.style.marginBottom=Math.max(0,r-pe.getBoundingClientRect().height)+'px'};
 s.classList.remove('aperta');mede();if(s.offsetHeight>innerHeight+1){s.classList.add('aperta');mede()}}
/* WebView antigo (antes do Chrome 84) nao conhece gap em flex: o CSS usa margem */
{const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';d.innerHTML='<i></i><i></i>';document.body.append(d);if(d.scrollHeight!=1)document.documentElement.classList.add('semgap');d.remove()}
if(document.fonts)document.fonts.ready.then(desce);addEventListener('resize',desce);
const faixa=(ok,certa,extra='')=>`<p>${ok?'Certo!':'Quase. A resposta é:'}<b>${esc(certa)}</b>${esc(extra)}</p><button class="bt"${ok<0?'':` id="ok" style="background:${ok?'#2B6B4A':'#9A3E45'}"`}>Continuar</button>`;
/* troca o rodape sem mexer no conteudo; se a tela rola, vai ate o fim pra faixa nao cobrir nada */
function rodape(h,cl=''){const pe=$('.pe');pe.className='pe '+cl;pe.innerHTML=h;$('.meio').style.marginBottom=0;ligaOk();if($('.lic').offsetHeight>innerHeight+1)scrollTo(0,document.documentElement.scrollHeight)}
/* toque duplo nao pula cartao */
const uma=f=>ev=>{if(ev.detail<2)f()},ligaOk=()=>$('#ok').onclick=uma(segue);
const btOuve=()=>temVoz()?`<div class="ouves"><button class="ouve" id="o1">${SOM}Ouvir</button><button class="ouve" id="o2">Devagar</button></div>`:`<p class="sem">Este celular está sem a voz em ${L.nome.toLowerCase()}. Dá pra seguir lendo.</p>`;
function ligaOuve(t){if($('#o1'))$('#o1').onclick=()=>falar(t);if($('#o2'))$('#o2').onclick=()=>falar(t,1)}
function opcoes(i,campo){const jaE=new Set([norm(i[L.id],L.id)]),jaP=new Set([i.pt]),r=[i];
 const u=+i.k.split('.')[0],pool=[...mist(UNIDADES[u].itens.filter(x=>x.frase==i.frase)),...mist(UNIDADES.flatMap(x=>x.itens).filter(x=>x.frase==i.frase))];
 for(const x of pool){if(r.length>3)break;const a=norm(x[L.id],L.id);if(jaE.has(a)||jaP.has(x.pt))continue;jaE.add(a);jaP.add(x.pt);r.push(x)}
 return mist(r).map(x=>({v:x[campo],c:x===i}))}
function passo(){const e=lic.q[lic.x];if(!e)return fim();if(e.t=='escutar'&&!temVoz())e.t='ler';window.__e=e;paraOuvir();guarda(0);
 ({novo,ler:escolha,escrever:escolha,escutar:escolha,montar,pares,falar:fala})[e.t](e)}
function segue(){lic.x++;lic.fez=Math.min(lic.tot,lic.fez+1);passo()}
function novo(e){const t=e.i[L.id];moldura(`<p class="ped">${e.i.k.startsWith('2.')?'Número novo':e.i.frase?'Frase nova':'Palavra nova'}</p><div class="alvo" lang="${L.id}">${t}</div><p class="trad">${e.i.pt}</p>${btOuve()}`,'<button class="bt" id="ok">Continuar</button>');ligaOuve(t);falar(t);ligaOk()}
function resultado(ok,e,certa,extra){bip(ok);marca(e.i,ok);if(!e.v&&!e.f){lic.t1++;if(ok)lic.c1++}
 if(!ok){lic.q.push({...e,v:1});lic.fez--}guarda(1);rodape(faixa(ok?1:0,certa,extra),ok?'certo':'erro')}
function escolha(e){const i=e.i,t=i[L.id],campo=e.t=='escrever'?L.id:'pt',o=opcoes(i,campo),[certa,extra]=e.t=='escrever'?[t]:[i.pt,t];
 const h={ler:`<p class="ped">O que quer dizer?</p><div class="alvo">${t}</div>${btOuve()}`,escrever:`<p class="ped">Como se diz em ${L.nome.toLowerCase()}?</p><div class="alvo">${i.pt}</div>`,escutar:`<p class="ped">Escuta e escolhe o significado</p><div class="escuta"><button class="grande ou" id="o1" aria-label="Ouvir">${SOM}</button><button class="ouve" id="o2">Devagar</button></div>`}[e.t];
 moldura(h+`<div class="ops">${o.map((x,n)=>`<button class="op" data-n="${n}">${x.v}</button>`).join('')}</div>`,'',faixa(-1,certa,extra));ligaOuve(t);if(e.t!='escrever')falar(t);
 const bs=[...app.querySelectorAll('.op')];bs.forEach((b,n)=>{if(o[n].c)b.dataset.c=1;b.onclick=uma(()=>{bs.forEach((y,m)=>{y.onclick=null;y.classList.add(o[m].c?'certo':m==n?'erro':'fora')});if(e.t=='escrever')falar(t);resultado(o[n].c,e,certa,extra)})})}
function montar(e){const i=e.i,t=i[L.id],certas=palavras(t),lm=new Set(certas.map(x=>norm(x,L.id)));
 const ex=mist(UNIDADES[i.k.split('.')[0]].itens.filter(x=>x.frase&&x!==i).flatMap(x=>palavras(x[L.id]))).filter(x=>{const m=norm(x,L.id);if(!m||lm.has(m))return 0;lm.add(m);return 1}).slice(0,3);
 const lim=x=>x.replace(/^[¿¡]|[.,!?]+$/g,'');const f=mist([...certas,...ex].map(lim)),r=[];
 moldura(`<p class="ped">Monta a frase em ${L.nome.toLowerCase()}</p><div class="alvo" style="font-size:26px">${i.pt}</div><div class="resp"></div><div class="fichas">${f.map((x,n)=>`<button class="fi" data-n="${n}">${x}</button>`).join('')}</div>`,'<button class="bt" id="ok" disabled>Conferir</button>',faixa(-1,t));
 const des=()=>{$('.resp').innerHTML=r.map((n,p)=>`<button class="fi" data-p="${p}">${f[n]}</button>`).join('');app.querySelectorAll('.fichas .fi').forEach((b,n)=>b.classList.toggle('usada',r.includes(n)));$('#ok').disabled=!r.length;app.querySelectorAll('.resp .fi').forEach(b=>b.onclick=()=>{r.splice(+b.dataset.p,1);des()})};
 app.querySelectorAll('.fichas .fi').forEach((b,n)=>b.onclick=()=>{r.push(n);des()});window.__m=certas.map(lim);
 /* reserva a altura da frase inteira, pras fichas nao descerem quando a resposta quebra linha */
 r.push(...window.__m.map(x=>f.indexOf(x)));des();desce();$('.resp').style.minHeight=$('.resp').offsetHeight+'px';r.length=0;des();
 $('#ok').onclick=()=>{const ok=norm(r.map(n=>f[n]).join(' '),L.id)==norm(certas.map(lim).join(' '),L.id);app.querySelectorAll('.fi').forEach(b=>b.onclick=null);falar(t);resultado(ok,e,t)}}
function pares(e){const a=mist(e.g),b=mist(e.g);let s=null,n=0,err=0;moldura(`<p class="ped">Junta os pares</p><div class="ops pares">${a.map((x,k)=>`<button class="op" data-l="0" data-k="${x.k}">${x[L.id]}</button><button class="op" data-l="1" data-k="${b[k].k}">${b[k].pt}</button>`).join('')}</div>`,'','<button class="bt">Continuar</button>');
 app.querySelectorAll('.op').forEach(o=>o.onclick=()=>{if(o.classList.contains('certo'))return;if(o.dataset.l==0)falar(item(o.dataset.k)[L.id]);if(!s||s==o||s.dataset.l==o.dataset.l){if(s)s.classList.remove('sel');s=s==o?null:o;if(s)s.classList.add('sel');return}
  const p=s;s=null;p.classList.remove('sel');if(p.dataset.k==o.dataset.k){p.classList.add('certo');o.classList.add('certo');bip(1);if(++n==4){lic.t1++;if(!err)lic.c1++;guarda(1);rodape('<button class="bt" id="ok">Continuar</button>')}}
  else{err++;bip(0);marca(item((p.dataset.l==0?p:o).dataset.k),0);salva();[p,o].forEach(y=>{y.classList.add('erro');setTimeout(()=>y.classList.remove('erro'),500)})}})}
function fala(e){const t=e.i[L.id];let tent=0;moldura(`<p class="ped">Fala em voz alta</p><div class="alvo">${t}</div><p class="trad">${e.i.pt}</p>${btOuve()}<div class="aviva"><p class="ouvi" aria-live="polite">Toca no microfone e fala.</p></div><button class="grande mic" id="mic" aria-label="Falar">${MIC}</button>`,'<button class="bt leve" id="pula">Agora não posso falar</button>',faixa(-1,t));ligaOuve(t);falar(t);
 $('#pula').onclick=uma(()=>{if(!e.f)lic.pul=1;paraOuvir();segue()});
 $('#mic').onclick=()=>{const m=$('#mic'),o=$('.ouvi');if(m.classList.contains('ativo')){paraOuvir();m.classList.remove('ativo');o.textContent='Toca no microfone e fala.';return}
  m.classList.add('ativo');o.textContent='Escutando…';ouvir((l,er)=>{if(!m.isConnected)return;m.classList.remove('ativo');if(er){o.textContent=er;return}
   const m2=l.map(x=>[parecido(t,x,L.id),x]).sort((a,b)=>b[0]-a[0])[0]||[0,''];tent++;
   if(passou(t,m2[0])){o.style.height=o.offsetHeight+'px';o.textContent='';m.disabled=true;return resultado(true,e,t)}
   bip(0);o.innerHTML=`O celular entendeu: <b>${esc(m2[1])}</b><br>Ouve de novo e tenta outra vez.`;if(tent==3){e.f=1;lic.t1++;marca(e.i,0);guarda(1);$('#pula').textContent='Seguir e revisar depois'}})}}
function fim(){const d=dia(0);if(!S.d.includes(d))S.d.push(d);S.d=S.d.slice(-400);delete S.a;let novoC=false,ir=null,bt='Voltar';const rev=lic.n==3,u=lic.u;
 if(!rev){const p=prog(L.id,u),antes=feito(L.id,u);p.l[lic.n]=1;if(!antes&&feito(L.id,u)){p.dt=d;novoC=true}}salva();
 const nf=rev?0:prog(L.id,u).l.filter(Boolean).length,pu=rev?-1:nf<3?u:temaP(L.id);if(pu>=0){ir=()=>comeca(pu,licaoP(L.id,pu));bt=pu==u?'Próxima lição':'Próximo tema: '+UNIDADES[pu].nome.pt}
 const tx=[lic.t1?lic.c1==lic.t1?'Tu acertou tudo de primeira.':`Tu acertou ${lic.c1} de ${lic.t1} de primeira.`:'',lic.pul?'Tu pulou a parte de falar.':''].filter(Boolean).join(' '),er=lic.er.slice(0,4).map(item);tela='fim';
 app.innerHTML=`<section class="lic"><div class="fim${er.length?' tem':''}">${rev?'':nf<3?carimbo(u,'',nf):carimbo(u,novoC?'bate':'')}<h1>${novoC?'Carimbo novo':rev?'Revisão feita':'Lição feita'}</h1>${tx?`<p>${tx}</p>`:''}${er.length?`<div class="olha"><h2>Pra olhar de novo</h2>${er.map(linha).join('')}</div>`:''}</div><div class="pe"><button class="bt" id="ok">${bt}</button>${ir?'<button class="bt leve" id="vt">Voltar aos temas</button>':''}</div></section>`;
 const volta=()=>{idioma();scrollTo(0,0)};if(novoC&&A)A.vibrar(80);scrollTo(0,0);app.querySelectorAll('.fr').forEach(b=>b.onclick=()=>falar(b.dataset.t));$('#ok').onclick=uma(ir||volta);if(ir)$('#vt').onclick=uma(()=>{aba='licoes';volta()})}
window.voltar=()=>{if(folha.className){fecha();return 1}if(tela=='licao'){sair();return 1}if(tela!='casa'){tela=='idioma'?casa():idioma();scrollTo(0,0);return 1}return 0};
window.onNova=()=>{if(tela=='casa')casa()};
tema0();casa();if(A&&A.abriu)A.abriu();
