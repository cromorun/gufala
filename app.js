/* ======== NUCLEO: ninguem edita (dados, tema claro/escuro) ======== */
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
if(ob(S.r)){for(const k in S.r){const r=S.r[k];if(!Array.isArray(r)||![0,1,2,3,4,5].includes(r[0])||!ehDia(r[1]))delete S.r[k]}}else delete S.r;
/* S.j: recordes dos jogos, 'en:memoria' -> numero. S.c: papos feitos, 'en:hotel' -> [vezes, ultimo dia] */
if(!ob(S.j))S.j={};for(const k in S.j)if(!Number.isInteger(S.j[k])||S.j[k]<0)delete S.j[k];
if(!ob(S.c))S.c={};for(const k in S.c){const c=S.c[k];if(!Array.isArray(c)||!Number.isInteger(c[0])||c[0]<1||!ehDia(c[1]))delete S.c[k]}
/* nao grava de novo o que ja esta gravado */
let gravado='';const salva=()=>{try{const t=JSON.stringify(S);if(t==gravado&&localStorage.getItem('carimbo')!=null)return;localStorage.setItem('carimbo',t);gravado=t}catch(e){}};
const diaS=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function seguidos(){let n=0,d=new Date();if(!S.d.includes(diaS(d)))d.setDate(d.getDate()-1);while(S.d.includes(diaS(d))){n++;d.setDate(d.getDate()-1)}return n}
const prog=(l,u)=>{const t=S.p[l]=S.p[l]||{},p=t[u]=t[u]||{};p.l=p.l||[0,0,0];return p};
const feito=(l,u)=>prog(l,u).l.every(x=>x);
const dia=n=>{const d=new Date();d.setDate(d.getDate()+n);return diaS(d)},br=d=>d.split('-').reverse().join('/');
/* S.r: 'en:0.3' -> [nivel, dia de rever]. Quem ja usava o app entra com um tema por dia, a partir de hoje */
const PRAZO=[1,3,7,16,35];
if(!S.r){S.r={};for(const l in S.p){let d=0;UNIDADES.forEach((x,u)=>{const f=(S.p[l][u]||{}).l||[],k=x.itens.filter((_,i)=>f[2]||f[i<6?0:1]);k.forEach(i=>S.r[l+':'+i.k]=[0,dia(d)]);if(k.length)d++})}salva()}
/* tema da vez: o primeiro sem carimbo. S.k: {en:8} = tema pulado com a prova; se passou nela, a vez segue dali */
const temaP=l=>{const k=ob(S.k)?S.k[l]:null,f=UNIDADES.findIndex((_,u)=>!feito(l,u));if(!Number.isInteger(k)||!UNIDADES[k]||!feito(l,k))return f;const d=UNIDADES.findIndex((_,u)=>u>k&&!feito(l,u));return d<0?f:d},licaoP=(l,u)=>prog(l,u).l.findIndex(x=>!x);
const carimbos=l=>UNIDADES.filter((_,u)=>feito(l,u)).length;
let L=null,tela='casa',aba='licoes',lic=null,busca='';
const abreL=id=>{L=IDIOMAS.find(x=>x.id==id);S.u=id;busca='';salva();tema0()};
/* tema */
const midia=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
const escuro=()=>S.t=='e'||(S.t!='c'&&(A&&A.escuro?A.escuro():!!(midia&&midia.matches)));
function tema0(){const e=escuro(),r=document.documentElement;r.classList.toggle('esc',e);IDIOMAS.forEach(l=>r.classList.toggle('l-'+l.id,l==L));if(A&&A.tema)A.tema(e)}
window.onTema=()=>{tema0();if(tela=='casa'||painel)redesenha()};if(midia&&midia.addEventListener)midia.addEventListener('change',onTema);
/* ======== AGENTE 2: aparencia() ======== */
function aparencia(){abre('<h2>Aparência</h2><p>Escolhe como o app fica.</p>'+[['','Igual ao celular'],['c','Claro'],['e','Escuro']].map(([k,n])=>{const on=(S.t||'')==k;return `<button class="li ca-op${on?' on':''}" data-k="${k}" aria-pressed="${on}"><i class="ca-am">${k!='e'?'<i></i>':''}${k!='c'?'<i class="e"></i>':''}</i>${n}${on?icone('certo'):''}</button>`}).join(''));folha.querySelectorAll('.li').forEach(b=>b.onclick=()=>{S.t=b.dataset.k;salva();fecha();onTema()})}
/* ======== NUCLEO: voz e comparacao de texto, ninguem edita ======== */
const temVoz=()=>A?A.voz(L.loc)>0:'speechSynthesis' in window;
function falar(t,devagar){if(!temVoz())return;if(A)return A.falar(t,L.loc,devagar?.55:.92);speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=L.loc;u.rate=devagar?.55:.92;speechSynthesis.speak(u)}
let ac;function bip(ok){try{ac=ac||new AudioContext();[ok?620:260,ok?930:200].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17)})}catch(e){}if(!ok&&A)A.vibrar(40)}
const ERRO={2:'O reconhecimento de voz precisa de internet. Confere a conexão.',1:'O reconhecimento de voz precisa de internet. Confere a conexão.',6:'Não ouvi nada. Toca no microfone e fala logo em seguida.',7:'Não deu pra entender. Fala mais perto do celular.',8:'O microfone ainda está ocupado. Espera um segundo e tenta de novo.',9:'O app está sem permissão de microfone. Libera nas configurações do celular.',12:'Este celular não reconhece fala neste idioma.',13:'Falta baixar este idioma no app Google do celular.',99:'Este celular não tem reconhecimento de voz. Instala ou atualiza o app Google.'};
let aoOuvir=null;
window.onFala=l=>{const f=aoOuvir;aoOuvir=null;f&&f(l,null)};
window.onFalaErro=c=>{const f=aoOuvir;aoOuvir=null;f&&f(null,ERRO[c]||'O microfone falhou. Tenta de novo.')};
/* roda tambem ao voltar pro app: redesenha sem perder rolagem; em Frases so se a voz mudou, pra nao fechar o teclado */
window.onVozes=()=>{if(tela=='idioma'&&!(aba=='frases'&&!$('.aviso')==temVoz()))redesenha()};
let rec;function ouvir(cb){aoOuvir=cb;if(A){A.calar();return A.ouvir(L.loc)}const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return onFalaErro(99);rec=new R();rec.lang=L.loc;rec.maxAlternatives=5;rec.onresult=e=>onFala([...e.results[0]].map(x=>x.transcript));rec.onerror=e=>onFalaErro({'no-speech':6,network:2,'not-allowed':9}[e.error]||5);rec.onend=()=>aoOuvir&&onFalaErro(7);rec.start()}
function paraOuvir(){aoOuvir=null;if(A)A.pararOuvir();else if(rec)try{rec.abort()}catch(e){}}
function norm(s,l){s=s.toLowerCase().replace(/ı/g,'i').replace(/ß/g,'ss').replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 if(l=='en')s=s.replace(/\bone hundred\b/g,'100').replace(/\b(\d+) 00\b/g,'$1 o clock');if(l=='fr')s=s.replace(/\b(\d+) ?h\b/g,'$1 heures');
 const w=NUM[l].split(' ');return s.split(' ').map(x=>{const i=w.indexOf(x);return i<0?x:NV[i]}).join(' ')}
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]}
function parecido(alvo,ouviu,l){const a=norm(alvo,l),b=norm(ouviu,l);if((' '+b+' ').includes(' '+a+' '))return 1;const x=a.replace(/ /g,''),y=b.replace(/ /g,'');return 1-lev(x,y)/Math.max(x.length,y.length,1)}
const passou=(alvo,n)=>n>=(alvo.length<5?.99:.75);
/* ======== AGENTE 2: abre(), fecha(), sair(), casa(), carimbo(), idioma(), linha(), frases(), tema() ======== */
function abre(h){folha.innerHTML=`<div class="cx" role="dialog" aria-modal="true"><i class="ca-alca"></i>${h}</div>`;folha.className='on'}
const fecha=()=>folha.className='';folha.onclick=e=>e.target==folha&&fecha();
function sair(){abre('<h2>Parar por agora?</h2><p>A lição fica guardada. Tu pode seguir depois.</p><button class="bt" id="fc">Continuar a lição</button><button class="bt leve" id="sr">Parar</button>');$('#fc').onclick=fecha;$('#sr').onclick=()=>{fecha();paraOuvir();idioma();scrollTo(0,0)}}
const FORMAS=['50%','4px','50%/38%','12px','2px'];
/* n: licoes feitas, quando o carimbo ainda esta se formando */
const ONDA='<svg class="id-onda" viewBox="0 0 46 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'+[4,12,20,28].map(y=>`<path d="M2 ${y}q5.500-5 11 0t11 0 11 0 11 0"/>`).join('')+'</svg>';
function carimbo(u,cl='',n=0){const p=prog(L.id,u);return `<div class="car s${u%5} ${n?'forma f'+n:cl}" style="--r:${[-5,3,-3,4,-6,2][u%6]}deg;--f:${FORMAS[u%5]}">${n?'':ONDA}<b>${UNIDADES[u].nome[L.id]}</b><span>${n?n+' de 3':p.dt?br(p.dt):''}</span></div>`}
const feitas=u=>prog(L.id,u).l.filter(Boolean).length,tintas=n=>`<span class="tintas">${[1,2,3].map(x=>`<i${x<=n?' class="on"':''}></i>`).join('')}</span>`,LICOES=u=>['Palavras',u==2?'Mais números':'Frases','Prova do carimbo'];
/* casa(), idioma(), trilha e folha do tema: trilha.js */
const linha=i=>`<button class="fr" data-t="${esc(i[L.id])}"><div><b>${i[L.id]}</b><span>${i.pt}</span></div><span class="som">${SOM}</span></button>`;
/* sem acento nem maiuscula; o apostrofo vale como espaco ou como nada ("j'ai" = "j ai" = "jai") */
const limpa=s=>s.toLowerCase().replace(/ı/g,'i').replace(/ß/g,'ss').replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const junta=s=>s.replace(/[^a-z0-9]+/g,' ').trim(),chave=s=>junta(limpa(s))+'|'+junta(limpa(s).replace(/['’]/g,''));
function frases(){const bu=$('.busca'),ls=[...app.querySelectorAll('.lin')],its=UNIDADES.flatMap(x=>x.itens).map(i=>chave(i.pt)+'|'+chave(i[L.id])),dv=document.createElement('button');dv.className='ouve dev';dv.textContent='Devagar';
 const filtra=()=>{busca=bu.value;const q=junta(limpa(busca));let n=0;ls.forEach((x,k)=>{x.hidden=!its[k].includes(q);if(!x.hidden)n++});app.querySelectorAll('.lista section').forEach(x=>x.hidden=!x.querySelector('.lin:not([hidden])'));$('.fila').hidden=$('.nota').hidden=!!q;$('#nada').hidden=n>0};
 bu.oninput=filtra;bu.onkeydown=ev=>{if(ev.key=='Enter')bu.blur()};filtra();
 app.querySelectorAll('.fila button').forEach(b=>b.onclick=()=>{const vai=()=>scrollTo(0,scrollY+$('#t'+b.dataset.h).getBoundingClientRect().top-$('.tr-topo').offsetHeight);vai();requestAnimationFrame(()=>{vai();requestAnimationFrame(vai)})});
 /* um so botao Devagar, que muda de linha; a rolagem compensa a linha que fechou acima */
 ls.forEach(x=>{const b=x.firstChild;b.onclick=()=>{falar(b.dataset.t);if(!temVoz()||dv.parentNode==x)return;const y=x.getBoundingClientRect().top;x.append(dv);dv.onclick=()=>falar(b.dataset.t,1);scrollBy(0,x.getBoundingClientRect().top-y)}})}
/* ======== NUCLEO: ninguem edita (revisao, licao guardada, jogos e papo) ======== */
const item=k=>{const[u,i]=k.split('.');return(UNIDADES[u]||{itens:[]}).itens[i]};
/* o que revisar hoje: erros primeiro, depois os vencidos do mais antigo pro mais novo */
const rever=(l=L.id)=>vencidos(l).slice(0,12);
function vencidos(l=L.id){const h=dia(0),meu=k=>k.startsWith(l+':')&&item(k.split(':')[1]),v=Object.keys(S.r).filter(k=>meu(k)&&S.r[k][1]<=h).sort((a,b)=>S.r[a][1]<S.r[b][1]?-1:S.r[a][1]>S.r[b][1]?1:0);
 return[...new Set([...Object.keys(S.e).filter(meu),...v])].map(k=>item(k.split(':')[1]))}
/* treino sem nada vencido: as 12 que o jogador menos sabe; o prazo delas nao muda */
const maisFracos=()=>mist(Object.keys(S.r).filter(k=>k.startsWith(L.id+':')&&item(k.split(':')[1]))).sort((a,b)=>S.r[a][0]-S.r[b][0]).slice(0,12).map(k=>item(k.split(':')[1]));
/* anota a resposta de um item; so a primeira tentativa na licao mexe no prazo */
function marca(i,ok){const k=L.id+':'+i.k,r=S.r[k];
 if(!ok){S.e[k]=1;if(!lic.er.includes(i.k))lic.er.push(i.k)}else if(lic.n==3&&!lic.er.includes(i.k))delete S.e[k];
 if(lic.vi.includes(i.k))return;lic.vi.push(i.k);
 if(!ok||!r)S.r[k]=[0,dia(1)];else if(r[1]<=dia(0)){const n=Math.min(4,r[0]+1);S.r[k]=[n,dia(PRAZO[n])]}}
/* JOGOS E PAPO (nucleo). Palavras do tema u; com u=-1, as que o jogador ja viu, completadas com as do tema atual */
function palavrasJogo(u,frases){const ok=i=>frases||!i.frase||i.k.startsWith('2.');if(u>=0)return UNIDADES[u].itens.filter(ok);
 const v=Object.keys(S.r).filter(k=>k.startsWith(L.id+':')).map(k=>item(k.split(':')[1])).filter(i=>i&&ok(i));if(v.length>=8)return v;const p=temaP(L.id);return[...new Set([...v,...UNIDADES[p<0?0:p].itens.filter(ok)])]}
/* so mexe no que ja foi visto. Errar poe na lista de rever, sem baixar o nivel; acertar so sobe se o prazo ja venceu */
function anotaJogo(i,ok){const k=L.id+':'+i.k,r=S.r[k];if(!r)return;if(!ok)S.e[k]=1;else if(r[1]<=dia(0)&&!S.e[k]){const n=Math.min(4,r[0]+1);S.r[k]=[n,dia(PRAZO[n])]}salva()}
const treinou=()=>{const d=dia(0);if(!S.d.includes(d))S.d.push(d);S.d=S.d.slice(-400)};
/* conta o dia de treino e guarda o recorde; devolve true se passou o recorde (a primeira vez nao conta). menor=true: menos e melhor */
function fimJogo(id,pts,menor){const k=L.id+':'+id,a=S.j[k],m=a==null||(menor?pts<a:pts>a);treinou();if(m)S.j[k]=pts;salva();return a!=null&&m}
function fimConversa(id){const k=L.id+':'+id;treinou();S.c[k]=[(S.c[k]||[0])[0]+1,dia(0)];salva()}
/* qual das respostas foi dita: indice, ou -1 se nenhuma ou se ficou em duvida entre duas. livre = o jogador completa ("Meu nome e…") */
function qualResposta(rs,ouvidas){const v=rs.map((r,i)=>{const alvo=r.f[L.id].replace('…','');return{i,alvo,n:Math.max(0,...ouvidas.map(x=>parecido(alvo,x,L.id)))}}).filter(x=>passou(x.alvo,x.n)).sort((a,b)=>b.n-a.n||b.alvo.length-a.alvo.length);
 return !v.length||(v[1]&&v[0].n<1&&v[0].n-v[1].n<.05)?-1:v[0].i}
/* licao guardada pra continuar depois; d=1 quando a pergunta atual ja foi respondida */
function guarda(d){S.a={l:L.id,u:lic.u,n:lic.n,x:lic.x+d,fez:Math.min(lic.tot,lic.fez+d),tot:lic.tot,t1:lic.t1,c1:lic.c1,pul:lic.pul,er:lic.er,vi:lic.vi,q:lic.q.map(e=>e.g?[e.t,e.g.map(i=>i.k)]:[e.t,e.i.k,e.v||0])};salva()}
function guardada(){if(!S.a)return null;try{const a=S.a,l=IDIOMAS.find(x=>x.id==a.l),ok=x=>{if(!x)throw 0;return x},it=k=>ok(item(k));
  ok(l&&(a.n===3?a.u===-1:[0,1,2].includes(a.n)&&UNIDADES[a.u])&&[a.x,a.fez,a.tot,a.t1,a.c1].every(x=>Number.isInteger(x)&&x>=0)&&a.tot&&a.q.length&&a.x<=a.q.length);[...a.er,...a.vi].forEach(it);
  return{l,lic:{u:a.u,n:a.n,x:a.x,fez:a.fez,tot:a.tot,t1:a.t1,c1:a.c1,pul:a.pul?1:0,er:[...a.er],vi:[...a.vi],q:a.q.map(([t,k,v])=>{if(t=='pares'){ok(k.length==4);return{t,g:k.map(it)}}ok(['novo','ler','escrever','escutar','montar','falar','lacuna','dialogo'].includes(t)&&(t!='dialogo'||DIALOGOS[k]));return{t,i:it(k),v}})}}}
 catch(e){delete S.a;salva();return null}}
function retoma(g){abreL(g.l.id);aba=g.lic.u<0?'revisar':'licoes';lic=g.lic;tela='licao';passo()}
/* ======== AGENTE 3: montagem da licao, tipos novos, moldura, faixa, exercicios, fim. Regras de acerto e S.* ficam iguais ======== */
const palavras=t=>t.replace(/ ([?!])/g,'$1').split(' ');
const podeMontar=i=>palavras(i[L.id]).length>=3;
function tipoPara(i,n){const v=temVoz();if(podeMontar(i)&&n%2==0)return'montar';return['ler','escrever',v?'escutar':'ler'][n%3]}
/* licao de frases: um tipo por posicao; numeros e as outras licoes seguem o tipoPara */
const TF=['montar','escutar','montar','escrever','montar','ler'];
function tipoFrase(i,x){const t=TF[x];return t=='montar'&&!podeMontar(i)||t=='escutar'&&!temVoz()?'ler':t}
/* tipos novos: entram na prova (n=2) e na revisao (n=3). O item que conta e o da resposta */
const semPonto=x=>x.replace(/^[¿¡]|[.,!?]+$/g,'');
/* buraco no meio da frase: {p:pedacos, x:posicao, c:certa, o:tres erradas}, ou null se a frase nao serve */
/* as erradas vem so do mesmo tema: fora dele aparecia "My name is Brazil". A traducao fica na tela, entao errada e a que nao diz aquilo.
   IRMAS: palavras do mesmo tema que diriam a mesma coisa na mesma lacuna (ou quase, tipo "komme" e "gehe"); nunca aparecem juntas */
const IRMAS={en:"fine good|want like|straight right|password key|take have|have get|work job|battery phone cell|movie movies|the your",es:"contraseña llave",it:"ore ora|password chiave|mal male|denti dente",
fr:"enfants fils|heure heures|est est-il c'est|droit droite|pas plus|déjeune déjeuner|fait fait-il",de:"geht geht's|komme bin|komme gehe fahre|möchte mag|der die dieser|deine die|kostet ist|liegt ist|Speisekarte Karte|Akku Handy",
tr:"annem anne|kardeşim kardeş|kaçta kaç|günü gün günün|odanız oda|dahil var|giderim gelirim|yemeğini yemeği|hava çok|yağacak yağıyor|toplantım toplantı|köpeğim köpek"};
function buraco(i){const id=L.id,p=palavras(i[id]),k=p.map(semPonto),nm=w=>norm(w,id),serve=w=>nm(w).replace(/ /g,'').length>2,M=w=>w[0]!=w[0].toLowerCase();if(!i.frase||p.length<3)return null;
 const pool=UNIDADES[i.k.split('.')[0]].itens.flatMap(z=>palavras(z[id]).map(semPonto).filter((w,n)=>(!z.frase||n)&&serve(w)));
 const erradas=c=>{const ja=new Set(k.map(nm));IRMAS[id].split('|').map(g=>g.split(' ').map(nm)).filter(g=>g.includes(nm(c))).forEach(g=>g.forEach(w=>ja.add(w)));return pool.filter(w=>{const m=nm(w);if(ja.has(m)||M(w)!=M(c))return false;ja.add(m);return true})};
 const cs=k.map((_,x)=>x).filter(x=>x&&serve(k[x])).sort((a,b)=>k[b].length-k[a].length).slice(0,2).map(x=>({p,x,c:k[x],o:erradas(k[x])})).filter(z=>z.o.length>2);
 if(!cs.length)return null;const z=mist(cs)[0];z.o=mist(z.o).slice(0,3);return z}
/* trocas em DIALOGOS onde uma errada tambem serviria: "Prazer" na despedida, wi-fi e cafe da manha ao chegar no hotel, cartao ao chegar no restaurante */
Object.assign(DIALOGOS['0.11'],{x:['1.11','0.8','0.7']});Object.assign(DIALOGOS['8.6'],{x:['8.11','7.7','10.9']});Object.assign(DIALOGOS['9.6'],{x:['9.8','9.10','7.11']});
/* temas 12 a 23. Mesmo formato: chave = resposta certa, q = pergunta que ouve, s = situacao, x = erradas. So entra se todos os itens existem */
const DIALOGOS2={
'12.7':{s:'Perguntam como tu vai pro trabalho.',x:['12.6','12.8','12.11']},
'12.8':{s:'Perguntam onde tu come ao meio-dia.',x:['12.7','12.10','12.6']},
'12.11':{s:'Perguntam o que tu faz no domingo.',x:['12.7','13.6','13.9']},
'13.7':{s:'Está muito abafado dentro do quarto.',x:['13.8','13.9','13.11']},
'13.8':{s:'Entra um vento gelado pela porta.',x:['13.7','13.6','13.11']},
'13.9':{s:'Perguntam onde tu deixou a chave.',x:['13.6','13.11','13.8']},
'13.10':{s:'Batem na porta e tu quer receber a visita.',x:['13.6','13.9','13.11']},
'14.6':{q:'14.9',x:['12.6','13.9','13.6']},
'14.7':{s:'Tu sai na rua e está tudo coberto de neve.',x:['14.8','14.10','13.9']},
'14.10':{s:'Tu quer saber se amanhã precisa de guarda-chuva.',x:['14.7','14.8','14.6']},
'14.11':{s:'Está chovendo e um cliente vai sair a pé.',x:['14.9','14.8','13.6']},
'15.6':{s:'A tua cabeça não para de doer.',x:['15.9','15.10','14.8']},
'15.7':{s:'O médico pede pra tu mostrar o lugar da dor.',x:['15.8','15.11','14.9']},
'15.8':{s:'O termômetro marca 39 graus.',x:['15.9','15.10','15.7']},
'15.9':{s:'Tu chega no dentista e ele pergunta o que tu tem.',x:['15.6','15.10','15.11']},
'15.10':{s:'Tu tropeçou e agora está mancando.',x:['15.6','15.9','15.8']},
'16.7':{s:'Tu gostou do casaco, mas quer em outra cor.',x:['16.10','16.11','16.8']},
'16.9':{s:'Tu provou a calça e ela cai na cintura.',x:['16.6','16.8','16.11']},
'16.10':{s:'Tu chegou num lugar gelado só com camiseta.',x:['16.6','16.7','16.8']},
'16.11':{s:'Uma amiga prova uma roupa bonita e pede a tua opinião.',x:['16.10','16.7','15.8']},
'17.6':{s:'Perguntam que veículo tu dirige no trabalho.',x:['17.9','17.11','17.10']},
'17.7':{s:'O combustível está acabando e tu não conhece a cidade.',x:['17.10','17.9','17.6']},
'17.8':{s:'Tu parou na bomba de combustível.',x:['17.7','17.6','16.10']},
'17.9':{s:'Tu ouve um estouro e a roda fica sem ar.',x:['17.11','17.8','17.6']},
'17.10':{s:'Tu achou uma vaga, mas não sabe se é permitido.',x:['17.7','17.11','17.8']},
'17.11':{s:'Tu quer saber se ainda falta muito pra chegar.',x:['17.7','17.10','17.9']},
'18.7':{q:'18.6',x:['18.11','18.10','17.9']},
'18.8':{s:'Perguntam a hora em que tu entra no trabalho.',x:['18.7','18.11','17.6']},
'18.9':{s:'Te chamam pra trabalhar, mas é o teu dia livre.',x:['18.8','18.7','18.11']},
'18.10':{s:'Te ligam bem na hora de sentar com a equipe.',x:['18.8','18.7','18.6']},
'18.11':{s:'A caixa é pesada demais pra ti.',x:['18.6','18.8','18.9']},
'19.6':{s:'Tu quer poder ligar pra um amigo novo.',x:['19.9','19.10','19.11']},
'19.7':{s:'Perguntam por que o teu celular desligou.',x:['19.8','19.10','19.6']},
'19.9':{s:'A bateria está no fim e tu vê uma tomada no café.',x:['19.10','19.11','19.6']},
'19.10':{s:'Tu e os amigos querem aparecer juntos na foto.',x:['19.9','19.7','19.11']},
'19.11':{s:'Tu está no hotel e nenhum site abre.',x:['19.8','19.6','19.10']},
'20.7':{q:'20.6',x:['20.10','20.11','19.7']},
'20.8':{s:'Tu quer convidar uma amiga pra ver um filme.',x:['20.10','20.9','20.11']},
'20.9':{s:'Perguntam que esporte de bola tu pratica.',x:['20.8','20.10','20.11']},
'20.10':{s:'Tu quer saber o gosto musical de um colega.',x:['20.8','20.9','20.7']},
'20.11':{s:'Perguntam como foi o passeio. Tu adorou.',x:['20.8','20.10','20.9']},
'21.7':{s:'Tu trabalhou o dia todo e só quer deitar.',x:['21.6','21.10','21.9']},
'21.8':{s:'O teu filho não voltou e não atende o celular.',x:['21.6','21.10','21.7']},
'21.9':{s:'Um amigo está nervoso por um problema pequeno.',x:['21.10','21.6','21.7']},
'21.10':{s:'Uma amiga passou na prova.',x:['21.9','21.8','21.7']},
'21.11':{s:'Um amigo te conta uma notícia triste.',x:['21.10','21.6','21.7']},
'22.6':{s:'Perguntam se tu tem algum animal em casa.',x:['22.9','22.10','22.11']},
'22.7':{s:'Uma amiga te mostra o gato dela.',x:['22.8','22.10','22.11']},
'22.8':{s:'Tu quer fazer carinho num cachorro que não conhece.',x:['22.7','22.10','22.11']},
'22.9':{s:'Tu chega no alto do morro e a vista é linda.',x:['22.8','22.7','22.6']},
'22.10':{s:'Tu quer nadar, mas a água corre rápido.',x:['22.8','22.7','22.6']},
'22.11':{s:'É noite, sem nenhuma nuvem, e tu aponta pro céu.',x:['22.8','22.7','22.6']},
'23.7':{s:'Perguntam qual é o teu maior plano pra este ano.',x:['23.9','23.10','23.11']},
'23.8':{q:'23.6',x:['23.9','23.10','23.11']},
'23.9':{s:'Perguntam o que tu fez ontem.',x:['23.7','23.8','23.10']},
'23.10':{s:'Tu quer saber o dia de dar parabéns a uma amiga.',x:['23.6','23.9','23.11']},
'23.11':{s:'Tu te despede de um amigo que volta logo.',x:['23.9','23.7','23.10']}};
for(const k in DIALOGOS2){const d=DIALOGOS2[k];if([k,...d.x].every(item)&&(!d.q||item(d.q)))DIALOGOS[k]=d}
const quer=(i,n,c)=>i.frase&&c.d<(n==2?2:1)&&DIALOGOS[i.k]?(c.d++,'dialogo'):i.frase&&c.l<(n==2?3:2)&&buraco(i)?(c.l++,'lacuna'):0;
function comeca(u,n,ls){let q=[];const its=u<0?mist(ls||rever()):UNIDADES[u].itens;
 if(n<2){const g=its.slice(n*6,n*6+6),tp=(i,x)=>n&&u!=2?tipoFrase(i,x):tipoPara(i,n&&x%2?x-1:x);for(let i=0;i<6;i+=2){q.push({t:'novo',i:g[i]},{t:'novo',i:g[i+1]},{t:tp(g[i],i),i:g[i]},{t:tp(g[i+1],i+1),i:g[i+1]})}
  q.push({t:'pares',g:mist(g).slice(0,4)});mist(g).slice(0,2).forEach(i=>q.push({t:'falar',i}))}
 else{const c={d:0,l:0};q=mist(its).map((i,x)=>({t:quer(i,n,c)||tipoPara(i,x),i}));mist(its).slice(0,3).forEach((i,x)=>q.splice(3+x*4,0,{t:'falar',i}))}
 if(!q.length)return idioma();
 lic={u,n,q,x:0,tot:q.length,fez:0,t1:0,c1:0,pul:0,er:[],vi:[],pula:n==2&&u>0&&!feito(L.id,u-1)&&!prog(L.id,u).l.some(x=>x)?1:0};tela='licao';passo()}
/* pula=1: prova de uma estacao ainda trancada. As respostas so entram na revisao se passar (ver fim). S.a guarda o pula; na retomada ele volta em passo() */
function grava(d){guarda(d);if(lic.pula){S.a.pula=1;salva()}}
function anota(i,ok){if(!lic.pula)return marca(i,ok);if(!ok&&!lic.er.includes(i.k))lic.er.push(i.k);if(!lic.vi.includes(i.k))lic.vi.push(i.k)}
/* fx: o que o rodape vai mostrar depois da resposta; a altura disso fica reservada desde o comeco */
function moldura(h,pe,fx,vista=''){lic.fx=fx;const f=lic.fez/lic.tot,de=lic.vis==null?f:lic.vis;lic.vis=f;app.innerHTML=`<section class="lic"><div class="barra"><button id="x" aria-label="Parar a lição">${icone('fecha')}</button>${barraLingua(f,de)}<div class="trilho" hidden><i style="width:${f*100}%"></i></div></div><div class="li-vista">${vista}</div><div class="meio">${h}</div><div class="pe">${pe}</div></section>`;$('#x').onclick=sair;scrollTo(0,0);desce()}
/* o conteudo encosta embaixo, perto do dedao; se nao couber, a tela fica mais apertada */
function desce(){const s=$('.lic'),m=$('.meio'),pe=$('.pe');if(!m)return;
 const mede=()=>{let r=0;if(lic.fx){const q=document.createElement('div');q.className=lic.fx.includes('li-rp')?'pe certo':'pe';q.style.cssText='position:absolute;visibility:hidden;left:0;right:0;margin:0';q.innerHTML=lic.fx;s.append(q);r=q.getBoundingClientRect().height;q.remove()}m.style.marginBottom=Math.max(0,r-pe.getBoundingClientRect().height)+'px'};
 for(const c of ['','justa','aperta']){s.className='lic '+c;mede();if(s.offsetHeight<=innerHeight+1)break}
 /* o desenho so aparece se couber com folga na sobra de cima */
 const v=$('.li-vista').firstChild;if(v){const w=Math.min(220,s.clientWidth-60,(v.parentNode.clientHeight-46)/.75);v.style.visibility=w<120?'hidden':'';v.style.width=Math.max(0,w)+'px'}}
/* acertou: a lingua estica na hora, ate onde a proxima pergunta vai comecar */
function estica(){const f=Math.min(1,(lic.fez+1)/lic.tot),i=$('.lg-tr i');if(i&&f>lic.vis){lic.vis=f;i.style.transform=`translateX(${100*(f-1)}%)`}}
const temaDe=i=>+i.k.split('.')[0],seloVista=u=>`<div class="selo li-selo"><span class="imp">${ilustra(u)}</span></div>`;
/* WebView antigo (antes do Chrome 84) nao conhece gap em flex: o CSS usa margem */
{const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute';d.innerHTML='<i></i><i></i>';document.body.append(d);if(d.scrollHeight!=1)document.documentElement.classList.add('semgap');d.remove()}
if(document.fonts)document.fonts.ready.then(desce);addEventListener('resize',desce);
const faixa=(ok,certa,extra='')=>`<div class="li-rp">${icone(ok?'certo':'errado','li-ri')}<p>${ok?'Certo!':'Quase. A resposta é:'}<b>${esc(certa)}</b>${esc(extra)}</p></div><button class="bt"${ok<0?'':` id="ok" style="background:var(${ok?'--okb':'--malb'})"`}>Continuar</button>`;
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
function passo(){const e=lic.q[lic.x];if(!e)return fim();if(e.t=='escutar'&&!temVoz())e.t='ler';window.__e=e;paraOuvir();if(lic.pula==null)lic.pula=S.a&&S.a.pula?1:0;grava(0);
 ({novo,ler:escolha,escrever:escolha,escutar:escolha,lacuna,dialogo,montar,pares,falar:fala})[e.t](e)}
function segue(){lic.x++;lic.fez=Math.min(lic.tot,lic.fez+1);passo()}
function novo(e){const t=e.i[L.id];moldura(`<p class="ped">${e.i.k.startsWith('2.')?'Número novo':e.i.frase?'Frase nova':'Palavra nova'}</p><div class="alvo" lang="${L.id}">${t}</div><p class="trad">${e.i.pt}</p>${btOuve()}`,'<button class="bt" id="ok">Continuar</button>','',seloVista(temaDe(e.i)));ligaOuve(t);falar(t);ligaOk()}
function resultado(ok,e,certa,extra){bip(ok);anota(e.i,ok);if(!e.v&&!e.f){lic.t1++;if(ok)lic.c1++}
 if(ok)estica();else{lic.q.push({...e,v:1});lic.fez--}grava(1);rodape(faixa(ok?1:0,certa,extra),ok?'certo':'erro')}
function escolha(e){const i=e.i,t=i[L.id],campo=e.t=='escrever'?L.id:'pt',o=opcoes(i,campo),[certa,extra]=e.t=='escrever'?[t]:[i.pt,t];
 const h={ler:`<p class="ped">O que quer dizer?</p><div class="alvo">${t}</div>${btOuve()}`,escrever:`<p class="ped">Como se diz em ${L.nome.toLowerCase()}?</p><div class="alvo">${i.pt}</div>`,escutar:`<p class="ped">Escuta e escolhe o significado</p><div class="escuta"><button class="grande ou" id="o1" aria-label="Ouvir">${SOM}</button><button class="ouve" id="o2">Devagar</button></div>`}[e.t];
 moldura(h+opsH(o),'',faixa(-1,certa,extra));ligaOuve(t);if(e.t!='escrever')falar(t);opsLiga(e,o,certa,extra,e.t=='escrever')}
const opsH=o=>`<div class="ops">${o.map((x,n)=>`<button class="op" data-n="${n}">${x.v}</button>`).join('')}</div>`;
/* liga as opcoes: fala=1 diz a resposta depois do toque; ao(ok) roda antes da faixa */
function opsLiga(e,o,certa,extra,fala,ao){const bs=[...app.querySelectorAll('.op')],t=e.i[L.id];bs.forEach((b,n)=>{if(o[n].c)b.dataset.c=1;b.onclick=uma(()=>{bs.forEach((y,m)=>{y.onclick=null;const c=o[m].c?'certo':m==n?'erro':'fora';y.classList.add(c);if(c!='fora')y.insertAdjacentHTML('beforeend',icone(c=='certo'?'certo':'errado'))});if(ao)ao(o[n].c);if(fala)falar(t);resultado(o[n].c,e,certa,extra)})})}
/* completa a frase */
function lacuna(e){const i=e.i,b=buraco(i);if(!b){e.t='ler';return escolha(e)}const o=mist([{v:b.c,c:true},...b.o.map(v=>({v,c:false}))]),w=b.p[b.x],a=w.indexOf(b.c);
 moldura(`<p class="ped">Completa a frase</p><div class="alvo" lang="${L.id}">${b.p.map((x,n)=>n==b.x?`<span class="li-cola">${w.slice(0,a)}<span class="falta" role="img" aria-label="palavra que falta">${o.map(y=>`<i>${y.v}</i>`).join('')}</span>${w.slice(a+b.c.length)}</span>`:x).join(' ')}</div><p class="trad">${i.pt}</p>${opsH(o)}`,'',faixa(-1,i[L.id],i.pt));
 opsLiga(e,o,i[L.id],i.pt,1,ok=>{const v=$('.falta');v.removeAttribute('role');v.removeAttribute('aria-label');v.classList.toggle('li-errou',!ok);v.children[o.findIndex(y=>y.c)].className='on'})}
/* responde: alguem pergunta (q) ou acontece uma coisa (s) */
function dialogo(e){const i=e.i,d=DIALOGOS[i.k],q=d.q&&item(d.q),o=mist([{v:i[L.id],c:true},...d.x.map(k=>({v:item(k)[L.id],c:false}))]);
 moldura(`<p class="ped">${q?'O que tu responde?':'O que tu diz?'}</p>${q?`<div class="balao" lang="${L.id}">${q[L.id]}<small lang="pt">${q.pt}</small></div>${btOuve()}`:`<div class="li-cena"><span class="imp">${ilustra(temaDe(i))}</span><p>${d.s}</p></div>`}${opsH(o)}`,'',faixa(-1,i[L.id],i.pt));if(q){ligaOuve(q[L.id]);falar(q[L.id])}opsLiga(e,o,i[L.id],i.pt,1)}
function montar(e){const i=e.i,t=i[L.id],certas=palavras(t),lm=new Set(certas.map(x=>norm(x,L.id)));
 const ex=mist(UNIDADES[i.k.split('.')[0]].itens.filter(x=>x.frase&&x!==i).flatMap(x=>palavras(x[L.id]))).filter(x=>{const m=norm(x,L.id);if(!m||lm.has(m))return 0;lm.add(m);return 1}).slice(0,3);
 const lim=x=>x.replace(/^[¿¡]|[.,!?]+$/g,'');const f=mist([...certas,...ex].map(lim)),r=[];
 moldura(`<p class="ped">Monta a frase em ${L.nome.toLowerCase()}</p><div class="alvo li-m">${i.pt}</div><div class="resp"></div><div class="fichas">${f.map((x,n)=>`<button class="fi" data-n="${n}">${x}</button>`).join('')}</div>`,'<button class="bt" id="ok" disabled>Conferir</button>',faixa(-1,t));
 const des=()=>{$('.resp').innerHTML=r.map((n,p)=>`<button class="fi" data-p="${p}">${f[n]}</button>`).join('');app.querySelectorAll('.fichas .fi').forEach((b,n)=>b.classList.toggle('usada',r.includes(n)));$('#ok').disabled=!r.length;app.querySelectorAll('.resp .fi').forEach(b=>b.onclick=()=>{r.splice(+b.dataset.p,1);des()})};
 app.querySelectorAll('.fichas .fi').forEach((b,n)=>b.onclick=()=>{r.push(n);des()});window.__m=certas.map(lim);
 /* reserva a altura da frase inteira, pras fichas nao descerem quando a resposta quebra linha */
 r.push(...window.__m.map(x=>f.indexOf(x)));des();desce();$('.resp').style.minHeight=$('.resp').offsetHeight+'px';r.length=0;des();
 $('#ok').onclick=()=>{const ok=norm(r.map(n=>f[n]).join(' '),L.id)==norm(certas.map(lim).join(' '),L.id);app.querySelectorAll('.fi').forEach(b=>b.onclick=null);falar(t);resultado(ok,e,t)}}
function pares(e){const a=mist(e.g),b=mist(e.g);let s=null,n=0,err=0;moldura(`<p class="ped">Junta os pares</p><div class="ops pares">${a.map((x,k)=>`<button class="op" data-l="0" data-k="${x.k}">${x[L.id]}</button><button class="op" data-l="1" data-k="${b[k].k}">${b[k].pt}</button>`).join('')}</div>`,'','<button class="bt">Continuar</button>');
 app.querySelectorAll('.op').forEach(o=>o.onclick=()=>{if(o.classList.contains('certo'))return;if(o.dataset.l==0)falar(item(o.dataset.k)[L.id]);if(!s||s==o||s.dataset.l==o.dataset.l){if(s)s.classList.remove('sel');s=s==o?null:o;if(s)s.classList.add('sel');return}
  const p=s;s=null;p.classList.remove('sel');if(p.dataset.k==o.dataset.k){[p,o].forEach(y=>{y.classList.remove('erro');y.classList.add('certo');sinal(y,'certo')});bip(1);if(++n==4){lic.t1++;if(!err)lic.c1++;estica();grava(1);rodape('<button class="bt" id="ok">Continuar</button>')}}
  else{err++;bip(0);marca(item((p.dataset.l==0?p:o).dataset.k),0);salva();[p,o].forEach(y=>{y.classList.add('erro');sinal(y,'errado');setTimeout(()=>{if(y.classList.contains('certo'))return;y.classList.remove('erro');sinal(y)},700)})}})}
function sinal(y,n){const a=y.querySelector('.ic');if(a)a.remove();if(n)y.insertAdjacentHTML('beforeend',icone(n))}
function fala(e){const t=e.i[L.id];let tent=0;moldura(`<p class="ped">Fala em voz alta</p><div class="alvo">${t}</div><p class="trad">${e.i.pt}</p>${btOuve()}<div class="aviva"><p class="ouvi" aria-live="polite">Toca no microfone e fala.</p></div><button class="grande mic" id="mic" aria-label="Falar">${MIC}</button>`,'<button class="bt leve" id="pula">Agora não posso falar</button>',faixa(-1,t));ligaOuve(t);falar(t);
 $('#pula').onclick=uma(()=>{if(!e.f)lic.pul=1;paraOuvir();segue()});
 $('#mic').onclick=()=>{const m=$('#mic'),o=$('.ouvi');if(m.classList.contains('ativo')){paraOuvir();m.classList.remove('ativo');o.textContent='Toca no microfone e fala.';return}
  m.classList.add('ativo');o.textContent='Escutando…';ouvir((l,er)=>{if(!m.isConnected)return;m.classList.remove('ativo');if(er){o.textContent=er;return}
   const m2=l.map(x=>[parecido(t,x,L.id),x]).sort((a,b)=>b[0]-a[0])[0]||[0,''];tent++;
   if(passou(t,m2[0])){o.style.height=o.offsetHeight+'px';o.textContent='';m.disabled=true;m.classList.add('li-ok');m.innerHTML=icone('certo');return resultado(true,e,t)}
   bip(0);o.innerHTML=`O celular entendeu: <b>${esc(m2[1])}</b><br>Ouve de novo e tenta outra vez.`;if(tent==3){e.f=1;lic.t1++;anota(e.i,0);grava(1);$('#pula').textContent='Seguir e revisar depois'}})}}
function fim(){const d=dia(0);if(!S.d.includes(d))S.d.push(d);S.d=S.d.slice(-400);delete S.a;let novoC=false,tinta=0,ir=null,bt='Voltar';const rev=lic.n==3,u=lic.u,meta=Math.ceil(lic.t1*.8),nao=lic.pula&&(!lic.t1||lic.c1<meta);
 if(lic.pula&&!nao){const p=prog(L.id,u);tinta=p.l.filter(x=>!x).length;p.l=[1,1,1];p.dt=d;novoC=true;lic.vi.forEach(z=>{const k=L.id+':'+z;S.r[k]=S.r[k]||[0,dia(1)]});lic.er.forEach(z=>S.e[L.id+':'+z]=1)}
 else if(!rev&&!nao){const p=prog(L.id,u),antes=feito(L.id,u);tinta=p.l[lic.n]?0:1;p.l[lic.n]=1;if(!antes&&feito(L.id,u)){p.dt=d;novoC=true}}salva();
 const nf=rev?0:prog(L.id,u).l.filter(Boolean).length,dep=UNIDADES.findIndex((_,z)=>z>u&&!feito(L.id,z)),pu=rev||nao?-1:nf<3?u:dep<0?temaP(L.id):dep;if(nao)bt='Voltar à trilha';if(pu>=0){ir=()=>comeca(pu,licaoP(L.id,pu));bt=pu==u?'Próxima lição':'Estação seguinte: '+UNIDADES[pu].nome.pt}
 /* 12 ou mais vencidas: revisar vem antes de coisa nova. Sobra pequena nao puxa outra revisao */
 let ir2=null,bt2='Voltar à trilha';const nv=vencidos().length,mais=()=>comeca(-1,3);if(rev&&nv>=6){ir=mais;bt=`Revisar mais ${Math.min(12,nv)}`}else if(!rev&&!nao&&ir&&nv>=12){ir2=ir;bt2=bt;ir=mais;bt='Revisar 12 agora'}
 const tx=[lic.t1?lic.c1==lic.t1?'Tu acertou tudo de primeira.':`Tu acertou ${lic.c1} de ${lic.t1} de primeira.`:'',nao&&lic.t1?`Pra abrir esta estação direto, precisa de ${meta}.`:'',lic.pul?'Tu pulou a parte de falar.':''].filter(Boolean).join(' '),er=lic.er.slice(0,4).map(item);tela='fim';
 /* o selo do tema: a tinta ganha agora entra por cima do estado anterior; na terceira, o carimbo bate */
 const imp=(k,cl='')=>`<span class="imp k${k} ${cl}">${ilustra(u)}</span>`,arte=rev?`<div class="li-vis">${[...new Set(lic.vi.map(k=>k.split('.')[0]))].slice(0,3).map(z=>`<div class="selo"><span class="imp">${ilustra(+z)}</span></div>`).join('')}</div>`:`<div class="li-premio"><div class="selo"><div class="li-q">${imp(nf-tinta)}${tinta?imp(nf,'li-tinta'):''}</div></div>${nao?'':nf<3?carimbo(u,'',nf):carimbo(u,novoC?'bate':'')}</div>`;
 app.innerHTML=`<section class="lic"><div class="fim"><div class="li-cb">${arte}<div class="li-tx"><h1>${novoC?'Carimbo novo':nao?'Ainda não abriu':rev?'Revisão feita':'Lição feita'}</h1>${tx?`<p>${tx}</p>`:''}</div></div>${er.length?`<div class="olha"><h2>Pra olhar de novo</h2><div class="li-lista">${er.map(linha).join('')}</div></div>`:''}</div><div class="pe"><button class="bt" id="ok">${bt}</button>${ir?`<button class="bt leve" id="vt">${bt2}</button>`:''}</div></section>`;
 if(er.length&&$('.lic').offsetHeight>innerHeight+1)$('.fim').classList.add('tem');/* so encolhe o premio se nao couber */
 const volta=()=>{idioma();scrollTo(0,0)};if(novoC&&A)A.vibrar(80);scrollTo(0,0);app.querySelectorAll('.fr').forEach(b=>b.onclick=()=>falar(b.dataset.t));$('#ok').onclick=uma(ir||volta);if(ir)$('#vt').onclick=uma(ir2||(()=>{aba='licoes';volta()}))}
/* ======== NUCLEO: ninguem edita ======== */
window.voltar=()=>{if(folha.className){fecha();return 1}if(tela=='licao'){sair();return 1}if(tela=='jogo'){sairJogo();return 1}if(tela=='fim'){idioma();scrollTo(0,0);return 1}return voltaIdioma()};
window.onNova=()=>{if(aba!='frases')redesenha()};
/* espera os outros arquivos (meta, poliglota, jogos) antes de desenhar */
addEventListener('DOMContentLoaded',()=>{tema0();casa();if(A&&A.abriu)A.abriu()});
