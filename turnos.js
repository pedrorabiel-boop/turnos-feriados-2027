{
const $=i=>document.getElementById(i),D=864e5,P=s=>Date.parse(s+'T00:00Z'),B=P('2026-12-28'),Y=s=>P('2027-'+s);
const DL='LMXJVSD',DN=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],MN=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const F=[['01-01','Año Nuevo'],['03-26','Viernes Santo'],['03-27','Sábado Santo'],['05-01','Día del Trabajo'],['05-21','Glorias Navales'],['06-21','Pueblos Indígenas'],['06-28','San Pedro y San Pablo'],['07-16','Virgen del Carmen'],['08-15','Asunción de la Virgen'],['09-17','Feriado adicional de Fiestas Patrias'],['09-18','Independencia Nacional'],['09-19','Glorias del Ejército'],['10-11','Encuentro de Dos Mundos'],['10-31','Iglesias Evangélicas'],['11-01','Todos los Santos'],['12-08','Inmaculada Concepción'],['12-25','Navidad']];
// informe.html usa este mismo archivo en modo solo lectura
const INF=document.body.dataset.modo==='informe';
const LT='ABCDEFGHIJKLM',J=Y('01-04'),mod=(a,b)=>(a%b+b)%b,dow=t=>mod(Math.round((t-B)/D),7);
const range=(a,b)=>{const r=[];for(let t=a;t<=b;t+=D)r.push(t);return r},fd=t=>{const d=new Date(t);return d.getUTCDate()+' '+MN[d.getUTCMonth()].slice(0,3)};
// Rotativa semanal: cada persona retrocede un día por semana; A = lunes 4 ene ... G = domingo 10 ene
const wk=t=>{const k=Math.round((t-B)/D);return mod(k%7+Math.floor(k/7)-1,7)};
// [día, noche]. Fin de semana: noche del viernes la hace el domingo; la del sábado, el viernes; la del domingo, el sábado
const team=t=>{const d=dow(t);return[wk(t),d===4?wk(t+2*D):d>4?wk(t-D):wk(t)]};
// Refuerzo: día, noche siguiente, 4 libres; H = día el lunes 4 ene
const ref=t=>{const k=Math.round((t-J)/D);return[7+mod(k,6),7+mod(k-1,6)]};
const on=t=>{const a=team(t),b=ref(t);return[[a[0],b[0]],[a[1],b[1]]]};
const LW=[['01-01','01-03','Año Nuevo 2027'],['03-26','03-28','Semana Santa'],['05-21','05-23','Glorias Navales'],['06-19','06-21','Pueblos Indígenas'],['06-26','06-28','San Pedro y San Pablo'],['07-16','07-18','Virgen del Carmen'],['09-17','09-19','Fiestas Patrias'],['10-09','10-11','Dos Mundos'],['10-30','11-01','Todos los Santos'],['12-08','12-08','Inmaculada']];
const E=LW.map(e=>({n:e[2],d:e[0]===e[1]?fd(Y(e[0])):fd(Y(e[0]))+' al '+fd(Y(e[1])),s:range(Y(e[0]),Y(e[1])).flatMap(t=>[[t,0],[t,1]])}));
for(const [x,n,d] of [['12-24','Navidad','24 al 25 dic'],['12-31','Fin de año','31 dic al 1 ene']]){const t=Y(x);E.push({n,d,s:[[t,1],[t+D,0],[t+D,1]]})}
const isF=new Map(F.map(f=>[Y(f[0]),f[1]])),long=new Set(LW.slice(0,9).flatMap(e=>range(Y(e[0]),Y(e[1]))));
const HIT=E.map(e=>{const o={};for(const [t,h] of e.s)for(const p of on(t)[h])(o[p]??={})[t]=((o[p]||{})[t]||0)+(h?2:1);return o});
const lab=(t,v)=>DL[dow(t)]+(v===3?' 24 h':v===2?' noche':' día');
// H y J entran al sorteo (definido el 30 dic 2026); v:2 marca lo guardado después de esa definición
const RD=[7,9];let S={v:2,N:Array(13).fill(''),R:[...RD],X:[],me:0};
const take=s=>{if(!s||!Array.isArray(s.N))return;const ints=(a,lo,hi)=>Array.isArray(a)?[...new Set(a)].filter(x=>Number.isInteger(x)&&x>=lo&&x<hi):[];S={v:2,N:S.N.map((_,i)=>String(s.N[i]||'').slice(0,30)),R:s.v===2?ints(s.R,7,13).slice(0,2):[...RD],X:ints(s.X,0,E.length),me:ints([s.me],0,13)[0]||0}};
const save=()=>{if(!INF)try{localStorage.setItem('turnos27b',JSON.stringify(S))}catch(e){}};
if(!INF)try{take(JSON.parse(localStorage.getItem('turnos27b')))}catch(e){}
function fromLink(){if(!location.hash.startsWith('#d='))return false;try{take(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(3).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))));if(!INF){save();history.replaceState(null,'',location.pathname)}}catch(e){}return true}
fromLink();
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nm=i=>LT[i]+(S.N[i].trim()?' · '+esc(S.N[i].trim()):''),full=i=>S.N[i].trim()?esc(S.N[i].trim())+' ('+LT[i]+')':'Médico '+LT[i];
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1],med=(c,v)=>c+(c===1?' médico':' médicos')+' con '+v,parejo=(s,n)=>{const q=Math.floor(s/n),x=s%n;return x?med(x,q+1)+' y '+med(n-x,q):med(n,q)};
function draw(){
 const T=S.N.map((_,i)=>HIT.filter((o,k)=>o[i]&&!S.X.includes(k)).length),tot=E.length-S.X.length;
 const pool=[0,1,2,3,4,5,6,...S.R].sort((a,b)=>T[b]-T[a]||a-b),rest=[7,8,9,10,11,12].filter(i=>!S.R.includes(i)).sort((a,b)=>T[b]-T[a]||a-b);
 const mx=T[pool[0]],mn=T[pool[pool.length-1]],pk=v=>pool.filter(i=>T[i]===v).map(full),a=pk(mx),b=pk(mn),sum=pool.reduce((s,i)=>s+T[i],0);
 $('t').innerHTML=mx===mn?'Todos comprometen '+mx+' de '+tot+' feriados':list(a)+(a.length>1?' comprometen ':' compromete ')+mx+' de '+tot+' feriados; '+list(b)+', '+mn;
 $('sub').textContent='Entre las '+pool.length+' personas del sorteo suman '+sum+' feriados comprometidos: el reparto parejo sería '+parejo(sum,pool.length)+'. '+(S.R.length<2&&!INF?'Falta marcar '+(S.R.length?'un médico':'dos médicos')+' de refuerzo para el sorteo.':'');
 const ver=k=>!INF||!S.X.includes(k),cab=i=>'<span>'+nm(i)+'</span><b>'+T[i]+'</b>';
 const row=i=>'<tr class="'+(i===S.me&&!INF?'on':'')+'"><th class="name">'+(INF?'<div>'+cab(i)+'</div>':'<button type="button" data-i="'+i+'" aria-pressed="'+(i===S.me)+'">'+cab(i)+'</button>')+'</th>'+HIT.map((o,k)=>!ver(k)?'':'<td class="'+(o[i]?'hit ':'')+(S.X.includes(k)?'off':'')+'">'+(o[i]?Object.entries(o[i]).map(([t,v])=>lab(+t,v)).join('<br>'):'')+'</td>').join('')+'</tr>',grp=x=>'<tr class="grp"><th colspan="'+(E.length+1)+'"><span>'+x+'</span></th></tr>';
 $('m').innerHTML='<thead><tr><th class="name">Persona y total</th>'+E.map((e,k)=>!ver(k)?'':'<th>'+e.n+'<br>'+e.d+(INF?'':'<br><input type="checkbox" id="x'+k+'" data-k="'+k+'" aria-label="Contar '+e.n+'"'+(S.X.includes(k)?'':' checked')+'>')+'</th>').join('')+'</tr></thead><tbody>'+grp('Entran al sorteo')+pool.map(row).join('')+grp('Refuerzos fuera del sorteo')+rest.map(row).join('')+'</tbody>';
 const me=INF?-1:S.me;
 if(!INF){const mine=[];for(let t=Y('01-01');t<=Y('12-31');t+=D){const o=on(t),v=(o[0].includes(me)?1:0)+(o[1].includes(me)?2:0);if(v)mine.push([t,v])}
 $('who').innerHTML='<strong>'+full(me)+'</strong> tiene '+T[me]+' de '+tot+' feriados comprometidos:';
 $('det').innerHTML=HIT.map((o,k)=>o[me]&&!S.X.includes(k)?'<li>'+E[k].n+': '+Object.entries(o[me]).map(([t,v])=>DN[dow(+t)]+' '+fd(+t)+(v===3?', 24 h':v===2?', noche':', día')).join(' y ')+'</li>':'').join('');
 $('seq').innerHTML=mine.slice(0,12).map(([t,v])=>'<li>'+DN[dow(t)]+' '+fd(t)+(v===3?', 24 h':v===2?', noche':', día')+'</li>').join('');}
 $('cal').innerHTML=MN.map((m,k)=>{const s=Date.UTC(2027,k,1),e=Date.UTC(2027,k+1,0);let h='<div><h3>'+m[0].toUpperCase()+m.slice(1)+'</h3><div class="g">'+[...DL].map(x=>'<b>'+x+'</b>').join('')+'<i></i>'.repeat(dow(s));for(let t=s;t<=e;t+=D){const a=team(t),r=ref(t),f=isF.get(t),two=x=>x[0]===x[1]?LT[x[0]]:LT[x[0]]+' '+LT[x[1]];h+='<div class="'+(long.has(t)?'l ':'')+(f?'f ':'')+([...a,...r].includes(me)?'me':'')+'" title="Día: '+nm(a[0])+', '+nm(r[0])+'. Noche: '+nm(a[1])+', '+nm(r[1])+(f?'. '+f:'')+'">'+new Date(t).getUTCDate()+'<span>'+two(a)+'</span><small>'+two(r)+'</small></div>'}return h+'</div></div>'}).join('');
 $('h').innerHTML='<thead><tr><th>Fecha</th><th>Feriado</th><th>Tipo</th><th>De día</th><th>De noche</th></tr></thead><tbody>'+F.map(f=>{const t=Y(f[0]),o=on(t);return'<tr><td>'+DN[dow(t)]+' '+fd(t)+'</td><td>'+f[1]+'</td><td>'+(long.has(t)?'Fin de semana largo':dow(t)>4?'Fin de semana común':'Aislado')+'</td><td>'+o[0].map(nm).join('<br>')+'</td><td>'+o[1].map(nm).join('<br>')+'</td></tr>'}).join('')+'</tbody>';
}
function fields(){const f=(i,x)=>'<div><label for="p'+i+'">Médico '+LT[i]+': '+x+'<input id="p'+i+'" data-p="'+i+'" autocomplete="off" maxlength="30" placeholder="Nombre" value="'+esc(S.N[i])+'"></label>'+(i>6?'<label class="chk" for="r'+i+'"><input type="checkbox" id="r'+i+'" data-r="'+i+'"'+(S.R.includes(i)?' checked':S.R.length>1?' disabled':'')+'>Entra al sorteo</label>':'')+'</div>';
 $('na').innerHTML=[0,1,2,3,4,5,6].map(i=>f(i,DN[i]+' '+(i+4)+' ene')).join('');
 $('nb').innerHTML=[7,8,9,10,11,12].map(i=>f(i,'día el '+DN[i-7]+' '+(i-3)+', noche el '+DN[i-6]+' '+(i-2))).join('')}
if(!INF){
$('m').onclick=e=>{const x=e.target.dataset.i;if(x){S.me=+x;save();draw();document.querySelector('#m [data-i="'+x+'"]').focus()}};
$('m').onchange=e=>{const k=+e.target.dataset.k;if(!e.target.checked&&S.X.length===E.length-1){e.target.checked=true;return}S.X=e.target.checked?S.X.filter(x=>x!==k):[...S.X,k];save();draw();$('x'+k).focus()};
for(const id of ['na','nb'])$(id).addEventListener('input',e=>{const p=e.target.dataset.p;if(p){S.N[+p]=e.target.value;save();draw()}});
$('nb').addEventListener('change',e=>{const r=e.target.dataset.r;if(r){S.R=e.target.checked?[...S.R,+r].slice(0,2):S.R.filter(x=>x!==+r);save();fields();draw();$('r'+r).focus()}});
if(/github\.io$|^127\.|^localhost$/.test(location.hostname)){$('share').hidden=false;const copiar=async pag=>{const u=new URL(pag,location.href.split(/[?#]/)[0]).href+'#d='+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(S)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');try{await navigator.clipboard.writeText(u);$('msg').textContent=''+(pag!=='./'?'Enlace del informe copiado':'Enlace editable copiado')+'. Quien lo abra verá los nombres.'}catch(e){$('url').hidden=false;$('url').value=u;$('url').select();$('msg').textContent='Copia el enlace de este campo.'}};$('copy').onclick=()=>copiar('./');$('copyinf').onclick=()=>copiar('informe.html');
}
fields()}
addEventListener('hashchange',()=>{if(fromLink()){if(!INF)fields();draw()}});
draw();
}
