// @ts-nocheck
/**
 * The Dojo's drills, views and keyboard handling: the N2 Dojo page's own
 * imperative code, kept close to how it was written so its behaviour does not
 * drift. The typed, tested parts (dataset parsing, answer records, level
 * filter) live in src/domain/dojo.ts; storage is src/storage/dojo.ts.
 */
import { buildDataset, dayKey, inCap as domainInCap, isMissed, list, nn, norm, normDim, recordAnswer, uniq } from '../../domain/dojo';
import { answerTime, dojoDoneOn, dojoStreak, dojoToday, dojoWeek } from '../../domain/dojoToday';
import { groupName } from '../../domain/groupName';
import { accuracy30, byKind, byLevel, clusterMastery, heatWeeks } from '../../domain/dojoStats';
import { drawWeak, missedToday, weakPool, weakSpots } from '../../domain/dojoWeak';
import { DOJO_MERGED_EVENT, clearCustomDataset, dojoPlan, dojoSyncStatus, loadCustomDataset, loadDojoState, saveCustomDataset, saveDojoState, setDojoLabels } from '../../storage/dojo';
import { countProgress, mergeStates, parseProgress } from '../../domain/dojoMerge';
import { ECO_APPS } from '../../eco/contract';
import { nextStudyStep } from '../../eco/nextStep';
import { CREDITS, DRILLS, SKELETON, dojoArg, dojoView, isDojoHash, viewSheet } from './shell';
import { bars, heatmap, masteryRows, tiles } from './charts';

/* The parsed dataset outlives a mount, so coming back from Workbooks is instant. */
let parsed=null;

export function mountDojo(root: HTMLElement, builtIn: string, pinned?: string): () => void {
const ac=new AbortController(),abortSig=ac.signal;
root.innerHTML=SKELETON;
/* ---------- helpers ---------- */
const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const kanjiOf=s=>{const p=String(s||'').split(/[・,、／\/\s]+/).filter(Boolean);return p.length>1?p:[...String(s||'')].filter(c=>/\p{Script=Han}/u.test(c))};
const strip=s=>String(s||'').replace(/^[〜~～]/,'');
const main=$('#main');

/* ---------- vocab for labels ---------- */
const FORM={1:'casual',2:'neutral',3:'polite',4:'written',5:'literary'};
const POL={'+':'+ good outcome','-':'− bad outcome','0':'neutral'};
const MAIN={will_ok:'will/request OK',no_will:'no will/request',fact_past:'past fact',neg_result:'bad result',pos_result:'good result',emotion_eval:'emotion/judgment',surprise:'surprise',speaker_only:'speaker only',third_person_only:'3rd person only',any:'anything'};
const DIMS={main_clause:'Main-clause constraint',connection:'Connection',formality:'Formality',polarity:'Polarity (+/−)',subject:'Subject',tense:'Tense',particle:'Particle',cluster:'Meaning cluster',meaning:'Meaning/nuance',order:'Word order (★)',vocab:'Kanji & vocab',keigo:'Keigo',spoken:'Spoken forms',pace:'Ran out of time'};
const CONN={'V-dict':'Verb, dictionary form (e.g. 行く)','V-masu-stem':'Verb ます-stem (e.g. 行きます → 行き)','V-te':'Verb て-form (e.g. 行く → 行って)','V-ta':'Verb past た-form (e.g. 行く → 行った)','V-nai':'Verb negative ない-form (e.g. 行く → 行かない)','V-nai-stem':'Verb negative without ない (e.g. 行かない → 行か)','V-ba':'Verb "if" ば-form (e.g. 行く → 行けば)','V-vol':'Verb "let\u2019s" form (e.g. 行く → 行こう)','V-plain':'Verbs only, any plain form (e.g. 行く・行った・行かない)','V-potential':'Verb "can" form (e.g. 行く → 行ける)','V-causative':'Verb "make/let" form (e.g. 行く → 行かせる)','V-passive':'Verb passive (e.g. 行く → 行かれる)','i-adj':'い-adjective (e.g. 高い)','i-adj-stem':'い-adjective without い (e.g. 高い → 高)','i-adj-ku':'い-adjective く-form (e.g. 高い → 高く)','i-adj-ba':'い-adjective "if" form (e.g. 高い → 高ければ)','na-adj':'な-adjective alone (e.g. 静か)','na-adj+な':'な-adjective + な (e.g. 静かな)','na-adj+である':'な-adjective + である (e.g. 静かである)','na-adj+だ':'な-adjective + だ (e.g. 静かだ)','na-adj+じゃ':'な-adjective + じゃ (e.g. 静かじゃ)','na-adj+なら':'な-adjective + なら (e.g. 静かなら)','N':'Any noun (e.g. 学生 \u201cstudent\u201d)','N+の':'Any noun + の (e.g. 学生の)','N+である':'Any noun + である (e.g. 学生である)','N+だ':'Any noun + だ (e.g. 学生だ)','plain-form':'Plain form (not です／ます)\n• Any verb (e.g. 行く)\n• Any い-adjective (e.g. 高い)\n• Any な-adjective + だ (e.g. 静かだ)\n• Any noun + だ (e.g. 学生だ)','plain-form(na-adj/N+な)':'Plain form, but な instead of だ\n• Any verb, no な (e.g. 行く)\n• Any い-adjective, no な (e.g. 高い)\n• Any な-adjective + な (e.g. 静かな)\n• Any noun + な (e.g. 学生な)','question-word':'Question word (e.g. 何・どう)','number':'Number + counter (e.g. 三人)'};
const cl=c=>CONN[c]||CONN[c.replace(/\(.*\)$/,'')]||c;
const SUPER={'plain-form':['V-plain','V-dict','V-ta','V-nai','i-adj','na-adj+だ','N+だ','plain-form(na-adj/N+な)'],'plain-form(na-adj/N+な)':['V-plain','V-dict','V-ta','V-nai','i-adj','na-adj+な','plain-form'],'V-plain':['V-dict','V-ta','V-nai','plain-form','plain-form(na-adj/N+な)']};

/* ---------- state ---------- */
let S=loadDojoState();
const save=()=>{S.t=Date.now();saveDojoState(S)};
const today=()=>dayKey(Date.now());
let CUR='';
const SYNC={device:'Kept on this device only; sign in to keep it in your account too.',waiting:'Signed in; reaching your account.',pending:'Signed in; saving to your account.',synced:'Saved to your account.'};
/* Progress merged in by the account sync: reload it, refresh what shows counts. */
window.addEventListener(DOJO_MERGED_EVENT,()=>{S=loadDojoState();hdr();if(['data','today','stats'].includes(CUR))RUN[CUR]()},{signal:abortSig});

let D=null;
const build=t=>parsed&&parsed.t===t?parsed.d:(parsed={t,d:buildDataset(t)}).d;

/* ---------- filters, stats ---------- */
const inCap=l=>domainInCap(l,S.prefs);
const missed=k=>isMissed(S,k);
function pool(full){let a=D.patterns.filter(p=>inCap(p.level)&&(!full||p.full));
  if(S.prefs.miss){const m=a.filter(p=>missed('p:'+p.id));if(m.length>=2)a=m}return a}
function wpick(arr,kf){if(!arr.length)return null;const w=arr.map(x=>{const k=kf(x),it=S.items[k];return!it?2:1+(missed(k)?5:0)});
  let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<arr.length;i++){r-=w[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
const doneNow=()=>dojoDoneOn(S,Date.now()),targetNow=()=>dojoToday(S,dojoPlan(),Date.now()).target;
/* Reaching the day's target opens the recap when he moves on, not over the explanation. */
let RECAP=false;
function record(keys,ok,o={}){
  const t=targetNow(),b=doneNow(),at=answerTime(S.day.d,o.at,Date.now());
  recordAnswer(S,keys,ok,o,dayKey(at),at);
  if(t>0&&b<t&&doneNow()>=t)RECAP=true;
  if(MIXING){MS.n++;if(ok)MS.c++}
  save();
}
const advance=f=>{commitPending();window.scrollTo(0,0);if(RECAP&&CUR!=='exam'){RECAP=false;goView('today');return}f()};
const goView=k=>{if(pinned){CUR=k;chrome();RUN[k]()}else location.hash='#/d/'+k};
/* the filter's one-line summary */
function hdr(){const p=S.prefs,mf=CUR==='map'?Object.values(MF).filter(Boolean).length:0;
  $('#fsum').textContent=`${p.only?`N${p.cap} only`:`Up to N${p.cap}`} · ${p.miss?'misses':'all patterns'}${mf?` · ${mf} filter${mf>1?'s':''}`:''}`;
  const n=$('#poolinfo');if(n&&D)n.textContent=pool(false).length+' patterns in range'}

/* ---------- shared renderers ---------- */
/* two-part patterns have several blanks; their answer lists the parts as "A…B" */
const BLANK=/[＿_]{2,}|＿/g;
const blanks=s=>(String(s||'').match(BLANK)||[]).length;
const partAt=(f,i)=>{const p=String(f||'').split('…');return p[Math.min(i,p.length-1)]};
const fillBlank=(s,f)=>{const e=esc(s);let i=0;return blanks(s)?e.replace(BLANK,()=>`<mark>${esc(partAt(f,i++))}</mark>`):e+(f?` <mark>${esc(f)}</mark>`:'')};
const plainFill=(s,f)=>{let i=0;return String(s||'').replace(BLANK,()=>partAt(f,i++))};
const polB=p=>p.pol==='-'?'<span class="b neg">− bad</span>':p.pol==='+'?'<span class="b pos">+ good</span>':'';
const DNA=[['level','Level',p=>p.level],['meaning','Meaning',p=>p.meaning],['cluster','Cluster',p=>groupName(p.cluster)+(p.sub?' · '+p.sub:'')],['connection','Connection',p=>p.conn.map(cl).join(' ｜ ')],
  ['formality','Formality',p=>p.form?p.form+' '+FORM[p.form]:''],['polarity','Polarity',p=>POL[p.pol]||p.pol],['main_clause','Main clause',p=>p.main.map(m=>MAIN[m]||m).join(', ')],
  ['subject','Subject',p=>p.subj],['tense','Tense',p=>p.tense],['particle','Particles',p=>p.particles],['spoken','Spoken only',p=>p.spoken?'yes':''],['nuance','Nuance',p=>p.nuance],['trap','Trap',p=>p.trap]];
function diffTable(ps){ps=ps.filter(Boolean);if(ps.length<2)return'';
  let h=`<div class="scroll"><table class="diff"><tr><th></th>${ps.map(p=>`<th class="jp"><button class="chip" data-open="${esc(p.id)}">${esc(p.pattern)}</button></th>`).join('')}</tr>`;
  for(const[k,l,f]of DNA){const v=ps.map(f);if(v.every(x=>!x))continue;const dif=!['nuance','trap','meaning'].includes(k)&&uniq(v).length>1;
    h+=`<tr class="${dif?'dif':''}"><th scope="row">${l}</th>${v.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`}
  return h+'</table></div><p class="mute small">Highlighted rows are the dimensions that separate these patterns.</p>'}
function dnaCard(p){const cons=p.contrast.map(D.res).filter(Boolean);
  return`<div class="dna"><div class="dh"><span class="pj jp">${esc(p.pattern)}</span><span class="b">${esc(p.level)}</span>${polB(p)}${p.variants?`<span class="mute jp">${esc(p.variants)}</span>`:''}</div>
  <p class="mean">${esc(p.meaning)}</p><dl class="dl">${DNA.filter(([k])=>!['meaning','nuance','trap','level'].includes(k)).map(([k,l,f])=>{const v=f(p);return v?`<dt>${l}</dt><dd>${esc(v)}</dd>`:''}).join('')}</dl>
  ${p.ex?`<p class="jp sent">${fillBlank(p.ex,p.ans||strip(p.pattern))}</p><p class="en">${esc(p.en)}</p>`:''}
  ${p.nuance?`<p><b>Nuance</b> ${esc(p.nuance)}</p>`:''}${p.trap?`<p class="trap"><b>Trap</b> ${esc(p.trap)}</p>`:''}
  ${cons.length?`<div class="chips"><b style="align-self:center">Confused with</b>${cons.map(c=>`<button class="chip jp" data-open="${esc(c.id)}">${esc(c.pattern)}</button>`).join('')}</div>`:''}</div>`}
function openP(id){const p=D.res(id);if(!p)return;
  $('#ovb').innerHTML=dnaCard(p)+`<div class="acts"><button class="btn" data-cmp="${esc(p.id)}">${S.diff.includes(p.id)?'In compare tray':'Add to compare'}</button>${p.ex?`<button class="btn" data-say="${esc(plainFill(p.ex,p.ans||strip(p.pattern)))}">Listen</button>`:''}${S.diff.length?`<a class="btn" href="#/d/diff">Compare ${S.diff.length} →</a>`:''}</div>`;
  const ov=$('#ov');if(!ov.open)ov.showModal();ov.scrollTop=0;$('#ovx').focus({preventScroll:true})}
const closeOv=()=>$$('dialog[open]').forEach(d=>d.close());
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';const v=speechSynthesis.getVoices().find(v=>/^ja/i.test(v.lang));if(v)u.voice=v;u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

/* ---------- why was my answer wrong ---------- */
const pairKey=(a,b)=>[a,b].sort().join('|');
const J=s=>`<b class="jp">${esc(s)}</b>`;
const setStr=(a,f)=>a.map(f).join(', ');
function diffsOf(a,b){const o=[];const same=(x,y)=>[...x].sort().join()===[...y].sort().join();
  if(a.conn.length&&b.conn.length&&!same(a.conn,b.conn))o.push(['Connection',a.conn.map(cl).join(' ｜ '),b.conn.map(cl).join(' ｜ ')]);
  if(a.form&&b.form&&a.form!==b.form)o.push(['Formality',a.form+'/5 '+FORM[a.form],b.form+'/5 '+FORM[b.form]]);
  if(a.pol!==b.pol)o.push(['Good or bad result',POL[a.pol]||a.pol,POL[b.pol]||b.pol]);
  if(a.main.length&&b.main.length&&!same(a.main,b.main))o.push(['What the main clause allows',setStr(a.main,m=>MAIN[m]||m),setStr(b.main,m=>MAIN[m]||m)]);
  if(a.subj&&b.subj&&a.subj!==b.subj)o.push(['Subject',a.subj,b.subj]);
  if(a.tense&&b.tense&&a.tense!==b.tense)o.push(['Tense',a.tense,b.tense]);
  return o}
const whyBox=h=>h?`<div class="whybox"><p class="wh">Why your answer is wrong</p>${h}</div>`:'';
function whyPair(pick,ans,lead){let h=lead?`<p>${lead}</p>`:'';
  if(!pick||!ans)return h;
  const tell=D.tell[pairKey(pick.id,ans.id)],df=diffsOf(pick,ans);
  h+=`<p>You chose ${J(pick.pattern)} = \u201c${esc(pick.meaning)}\u201d. The answer is ${J(ans.pattern)} = \u201c${esc(ans.meaning)}\u201d.</p>`;
  if(tell)h+=`<p class="tell"><b>How to tell them apart:</b> ${esc(tell)}</p>`;
  if(pick.nuance)h+=`<p>${J(pick.pattern)}: ${esc(pick.nuance)}</p>`;
  if(ans.nuance)h+=`<p>${J(ans.pattern)}: ${esc(ans.nuance)}</p>`;
  h+=df.length?`<p>What separates them:</p><ul>${df.slice(0,4).map(d=>`<li><b>${d[0]}:</b> ${esc(pick.pattern)} is ${esc(d[1])}; ${esc(ans.pattern)} is ${esc(d[2])}</li>`).join('')}</ul>`
    :`<p>Their grammar rules are the same here, so only the meaning and usage above decide it.</p>`;
  return h}
const DIMHELP={connection:'the form of the word attached before the pattern',formality:'a casual and a formal register clashing',polarity:'whether the pattern suits a good or a bad result',
  main_clause:'what kind of ending (request, intention, fact\u2026) the main clause may take',subject:'who is allowed to be the subject',tense:'past or non-past timing',particle:'a wrong or missing particle'};

/* ---------- MCQ engine ---------- */
let Q=null,done=false,NEXT=null,KEY=null,TM=null;
/* An answer is saved when he moves on, so Undo can drop a mis-tap. Saving at once and
   taking it back would not work: the account merge never lowers a count. */
let PEND=null;
const commitPending=()=>{const f=PEND;PEND=null;if(!f)return;f();const u=$('#undo');if(u)u.hidden=true};
const goNext=()=>advance(()=>NEXT&&NEXT());
function undo(){const q=Q;if(!PEND||!q||!q.host)return;PEND=null;mcq(q,q.host)}
const sess={},retry={};
var MIXING=false,MS={n:0,c:0},mixLast='';
function nextFrom(mode,gen){const r=retry[mode]||(retry[mode]=[]);r.forEach(x=>x.due--);const i=r.findIndex(x=>x.due<=0);if(i>=0)return r.splice(i,1)[0].q;return gen()}
function mcq(q,host){Q=q;done=false;q.t0=Date.now();q.host=host;
  host.innerHTML=`<div class="card enter" id="card">${qline(q.meta)}<div class="prompt">${q.promptHTML}</div>${q.ask?`<p class="ask">${esc(q.ask)}</p>`:''}
  <div class="opts ${q.opts.length>4?'two':''} ${q.opts.every(o=>[...o.label].length<=2)?'glyph':''}">${q.opts.map((o,i)=>`<button class="opt" data-a="${i}"><span class="bub">${i+1}</span><span class="ol jp">${esc(o.label)}</span></button>`).join('')}</div>
  <div class="explain" id="explain" hidden></div>
  <div class="foot">${VERDICT}<div class="acts">${q.noGuess?'':`<label class="gs"><input type="checkbox" id="gbox"> I'm guessing <kbd>G</kbd></label>`}
  ${q.speak?`<button class="btn" data-say="${esc(q.speak)}">Listen <kbd>R</kbd></button>`:''}${q.extraBtn||''}<span class="grow"></span><button class="btn" id="undo" hidden>Undo <kbd>U</kbd></button><button class="btn pri" id="nxt" hidden>Next <kbd>Space</kbd></button></div></div></div>`;
  q.mount&&q.mount();sessShow(q.mode)}
/* What was asked on the left, this session's score on the right. */
const qline=m=>`<div class="qline"><span class="qmeta">${esc(m||'')}</span><span class="sess" id="sess"></span></div>`;
/* The mark sheet's stamp and the answer, in the bar that holds Next. */
const VERDICT='<p class="verdict" id="verdict" role="status" hidden></p>';
function stamp(ok,g,text){const v=$('#verdict');if(!v)return;v.hidden=false;v.className='verdict '+(ok?'yes':'no');
  v.innerHTML=`<span class="stamp" aria-hidden="true">${ok?(g?'△':'正'):'誤'}</span><span class="vt"><b>${ok?(g?'Right, a guess':'Right'):'Wrong'}</b>${text?` <span class="va">${text}</span>`:''}</span>`;
  v.closest('.foot').classList.add('done')}
/* A long question can leave the explanation under the bar: bring its first lines up. */
function reveal(el){const f=el.closest('.card').querySelector('.foot'),over=el.getBoundingClientRect().top+150-f.getBoundingClientRect().top;
  if(over>0)window.scrollBy({top:over,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function answer(i){if(done||!Q)return;done=true;clearInterval(TM);const q=Q,ok=i===q.ans,g=!!($('#gbox')&&$('#gbox').checked);
  $$('.opt').forEach((b,j)=>{b.disabled=true;if(j===q.ans)b.classList.add('ok');if(j===i){b.classList.add('ch');if(!ok)b.classList.add('bad')}});
  const dim=i<0?'pace':(q.dim||(q.dimOf?q.dimOf(i):'meaning'));
  stamp(ok,g,ok?'':'Answer: '+J(String(q.opts[q.ans].label).split('\n')[0]));$('#card').classList.add('done');
  const gl=$('.gs');if(gl)gl.hidden=true;
  const ex=$('#explain');ex.innerHTML=(i<0?'<p class="trap"><b>Time is up.</b> On the real test, move on and come back.</p>':'')+(!ok&&i>=0&&q.why?whyBox(q.why(i)):'')+q.explain(i,ok);ex.hidden=false;
  const nb=$('#nxt');nb.hidden=false;nb.focus({preventScroll:true});
  /* It counts for the day he answered it, also when he moves on after midnight. */
  const at=Date.now();
  const commit=()=>{record(q.keys,ok,{dim,cluster:q.cluster,guess:g,at});
    if((!ok||g)&&q.mode!=='exam')(retry[q.mode]||(retry[q.mode]=[])).push({q,due:3});
    const s=sess[q.mode]||(sess[q.mode]={n:0,c:0});s.n++;if(ok)s.c++;sessShow(q.mode)};
  /* Exam keeps real-test rules, and a timed-out answer was not a tap: both are saved at once. */
  const ub=$('#undo');if(i>=0&&q.mode!=='exam'&&ub){commitPending();PEND=commit;ub.hidden=false}else commit();
  q.after&&q.after(ok,i);reveal(ex)}
function sessShow(m){if(MIXING){const el=$('#sess');if(el&&MS.n)el.textContent=`${MS.c}/${MS.n} right`;return}const s=sess[m],el=$('#sess');if(el&&s)el.textContent=`${s.c}/${s.n} right`}
const emptyMsg='<div class="card empty">Nothing matches the current filter. Widen the level, or choose all patterns.<div class="acts"><button class="btn pri" data-filter>Change the filter</button></div></div>';

/* ---------- generators ---------- */
const opt=p=>({id:p.id,label:p.pattern,p});
function fillDistractors(p,base,n){let ds=base.filter(x=>x&&x.id!==p.id);
  const seen=new Set([norm(p.pattern)]);ds=ds.filter(x=>!seen.has(norm(x.pattern))&&seen.add(norm(x.pattern)));
  if(ds.length<n){for(const x of shuffle(D.patterns.filter(x=>x.cluster===p.cluster&&inCap(x.level)))){if(ds.length>=n)break;if(x.id!==p.id&&!seen.has(norm(x.pattern))){seen.add(norm(x.pattern));ds.push(x)}}}
  if(ds.length<n){for(const x of shuffle(pool(false))){if(ds.length>=n)break;if(x.id!==p.id&&!seen.has(norm(x.pattern))){seen.add(norm(x.pattern));ds.push(x)}}}
  return ds.slice(0,n)}
function dimBetween(a,b){if(!a||!b)return'meaning';const eq=(x,y)=>[...x].sort().join()===[...y].sort().join();
  if(!eq(a.main,b.main))return'main_clause';if(a.pol!==b.pol)return'polarity';if(!eq(a.conn,b.conn))return'connection';
  if(a.form!==b.form)return'formality';if(a.subj!==b.subj)return'subject';if(a.cluster!==b.cluster)return'cluster';return'meaning'}
function genDuel(target){
  const gs=target?D.groups.filter(g=>D.res(g.answer)===target):D.groups.filter(g=>{const a=D.res(g.answer);return(!a||inCap(a.level))&&(!S.prefs.miss||missed('g:'+g.gid)||(a&&missed('p:'+a.id)))});
  const ps=target?(target.full&&target.ex?[target]:[]):pool(true).filter(p=>p.ex);
  if(gs.length&&(Math.random()<.55||!ps.length)){
    const g=wpick(gs,g=>'g:'+g.gid);const opts=shuffle(g.ids.map(x=>{const p=D.res(x);return p?opt(p):{id:x,label:x}}));
    const a=D.res(g.answer);let ans=opts.findIndex(o=>o.id===g.answer||(a&&o.id===a.id)||norm(o.label)===norm(g.answer));if(ans<0)ans=0;
    const gFill=blanks(g.sentence)>1&&a&&a.ans.includes('…')?a.ans:strip(opts[ans].label);
    return{mode:'duel',keys:['g:'+g.gid,a&&'p:'+a.id],cluster:a&&a.cluster,meta:`Confusable group · differs by ${(DIMS[g.dim]||g.dim).toLowerCase()}`,
      promptHTML:`<span class="jp">${esc(g.sentence)}</span>`,ask:blanks(g.sentence)>1?'Which pattern fills all the blanks?':'Which pattern fits the blank?',opts,ans,dim:null,
      dimOf:i=>g.dim&&DIMS[g.dim]?g.dim:dimBetween(opts[i].p,opts[ans].p),speak:plainFill(g.sentence,gFill),
      why:i=>{const o=opts[i],w=g.why[o.id]||g.why[norm(o.label)]||g.why[norm(o.id)];return whyPair(o.p&&o.p.meaning!=null?o.p:D.res(o.id),a,w?`<b>In this sentence,</b> ${J(o.label)} does not work: ${esc(w)}`:(g.rule?`<b>The rule here:</b> ${esc(g.rule)}`:''))},
      explain:(i,ok)=>{let h=`<p class="jp sent">${fillBlank(g.sentence,gFill)}</p>`;if(g.rule)h+=`<p class="rule"><b>Rule</b> ${esc(g.rule)}</p>`;
        h+=opts.map((o,j)=>{const w=g.why[o.id]||g.why[norm(o.label)]||g.why[norm(o.id)];return j===ans||!w?'':`<p class="why"><b class="jp">${esc(o.label)}</b> ${esc(w)}</p>`}).join('');
        return h+diffTable(opts.map(o=>o.p))}}}
  if(!ps.length)return null;
  const p=wpick(ps,p=>'p:'+p.id);const opts=shuffle([p,...fillDistractors(p,shuffle(p.contrast.map(D.res)),3)].map(opt));const ans=opts.findIndex(o=>o.id===p.id);
  return{mode:'duel',keys:['p:'+p.id],cluster:p.cluster,meta:`${groupName(p.cluster)}${p.sub?' · '+p.sub:''} · ${p.level}`,promptHTML:`<span class="jp">${esc(p.ex)}</span>`,ask:blanks(p.ex)>1?'Which pattern fills all the blanks?':'Which pattern fits the blank?',
    opts,ans,dimOf:i=>dimBetween(opts[i].p,p),speak:plainFill(p.ex,p.ans||strip(p.pattern)),
    why:i=>whyPair(opts[i].p,p,`The sentence means: “${esc(p.en)}” So the blank has to express “${esc(p.meaning)}”.`),
    explain:(i,ok)=>`<p class="jp sent">${fillBlank(p.ex,p.ans||strip(p.pattern))}</p>${p.en?`<p class="en">${esc(p.en)}</p>`:''}${p.trap?`<p class="trap"><b>Trap</b> ${esc(p.trap)}</p>`:''}${diffTable(opts.map(o=>o.p))}`}}
const sig=p=>[[...p.conn].sort().join(),p.form,p.pol,[...p.main].sort().join(),p.subj].join('|');
function genSieve(target){const ps=(target?[target]:pool(false)).filter(p=>p.conn.length&&(p.main.length||p.form));const t=wpick(ps,p=>'s:'+p.id);if(!t)return null;
  const cand=shuffle(D.patterns.filter(x=>x.id!==t.id&&inCap(x.level)&&sig(x)!==sig(t)&&norm(x.pattern)!==norm(t.pattern)));
  const ds=[...cand.filter(x=>t.contrast.includes(x.id)),...cand.filter(x=>x.cluster===t.cluster),...cand].filter((x,i,a)=>a.indexOf(x)===i).slice(0,3);
  if(ds.length<2)return null;const opts=shuffle([t,...ds].map(opt)),ans=opts.findIndex(o=>o.id===t.id);
  const cluesOf=x=>[['Cluster',groupName(x.cluster)+(x.sub?' · '+x.sub:'')],['Connection',[...x.conn].map(cl).sort().join(' ｜ ')],['Main clause',x.main.map(m=>MAIN[m]||m).sort().join(', ')],['Polarity',POL[x.pol]||''],
    ['Formality',x.form?x.form+' '+FORM[x.form]:''],['Subject',x.subj],['Tense',x.tense],['Meaning',x.meaning]];
  const mine=cluesOf(t),others=ds.map(cluesOf),power=i=>mine[i][0]==='Meaning'?-1:others.filter(o=>o[i][1]!==mine[i][1]).length;
  const clues=mine.map((c,i)=>[c[0],c[1],i,power(i)]).filter(c=>c[1]).sort((x,y)=>y[3]-x[3]);
  const splits=(o,n)=>clues.slice(0,n).some(c=>o[c[2]][1]!==c[1]);
  let shown=Math.min(3,clues.length);while(shown<clues.length&&!others.every(o=>splits(o,shown)))shown++;
  const sieveWhy=i=>{const x=opts[i].p,o=cluesOf(x),seen=clues.slice(0,shown);
    const bad=seen.filter(c=>o[c[2]][1]!==c[1]),good=seen.filter(c=>o[c[2]][1]===c[1]);
    let h=bad.length?`<p>These clues on screen rule out ${J(x.pattern)}:</p><ul>${bad.map(c=>`<li><b>${c[0]}:</b> the clue says \u201c${esc(c[1])}\u201d, but ${esc(x.pattern)} is \u201c${esc(o[c[2]][1]||'not marked')}\u201d</li>`).join('')}</ul>`:'';
    if(good.length)h+=`<p class="mute">Shared by both, so no help: ${good.map(c=>c[0].toLowerCase()).join(', ')}.</p>`;
    return h+whyPair(x,t,'')};
  return{mode:'sieve',keys:['s:'+t.id,'p:'+t.id],cluster:t.cluster,meta:`Identify from DNA · ${t.level}`,ask:'Which pattern has this DNA? Reveal more clues if you need them.',
    promptHTML:`<dl class="clue" id="clues">${clues.map((c,i)=>`<dt class="${i<shown?'':'hid'}">${c[0]}</dt><dd class="${i<shown?'':'hid'}">${esc(c[1])}</dd>`).join('')}</dl>`,
    opts,ans,why:sieveWhy,dimOf:i=>dimBetween(opts[i].p,t),extraBtn:`<button class="btn" id="clueb">+ Clue <kbd>C</kbd></button>`,
    mount(){const b=$('#clueb');const more=()=>{if(shown>=clues.length||done)return;shown++;$$('#clues .hid').slice(0,2).forEach(e=>e.classList.remove('hid'));if(shown>=clues.length)b.disabled=true};b.onclick=more;this.more=more;if(shown>=clues.length)b.disabled=true},
    explain:()=>`<p>Clues used: <b>${shown}/${clues.length}</b></p>${t.ex?`<p class="jp sent">${fillBlank(t.ex,t.ans||strip(t.pattern))}</p><p class="en">${esc(t.en)}</p>`:''}${diffTable(opts.map(o=>o.p))}`}}
function genConnect(target){const ps=(target?[target]:pool(false)).filter(p=>p.conn.length);const p=wpick(ps,p=>'c:'+p.id);if(!p)return null;const right=pick(p.conn);
  const banned=new Set([...p.conn,...p.conn.flatMap(c=>SUPER[c]||[])]);
  const all=uniq(D.patterns.flatMap(x=>x.conn)).filter(c=>!banned.has(c));
  const near=all.filter(c=>c.slice(0,2)===right.slice(0,2));const ds=uniq([...shuffle(near).slice(0,2),...shuffle(all)]).slice(0,3);if(ds.length<2)return null;
  const opts=shuffle([right,...ds]).map(c=>({id:c,label:cl(c)})),ans=opts.findIndex(o=>o.id===right);
  return{mode:'connect',keys:['c:'+p.id,'p:'+p.id],cluster:p.cluster,meta:`${p.level} · ${groupName(p.cluster)}`,dim:'connection',
    promptHTML:`<span class="jp">＿＿ ${esc(p.pattern)}</span><span class="sub">${esc(p.meaning)}</span>`,ask:'Which form can attach directly before it?',opts,ans,
    why:i=>{const c=opts[i].id,takes=D.patterns.filter(x=>x.id!==p.id&&x.conn.includes(c)&&inCap(x.level)),eg=takes.find(x=>x.cluster===p.cluster)||takes[0];
      return`<p>${J(p.pattern)} (“${esc(p.meaning)}”) cannot follow <b>${esc(cl(c))}</b>. It attaches to: <b>${esc(p.conn.map(cl).join(' ｜ '))}</b>.</p>${eg?`<p>${esc(cl(c))} is what you would put before, for example, ${J(eg.pattern)} (“${esc(eg.meaning)}”).</p>`:''}${p.ex?`<p>See it in the example: <span class="jp">${fillBlank(p.ex,p.ans||strip(p.pattern))}</span></p>`:''}`},
    explain:()=>`<p><b>All allowed:</b> ${p.conn.map(c=>`<span class="b">${esc(cl(c))}</span>`).join(' ')}</p>${p.ex?`<p class="jp sent">${fillBlank(p.ex,p.ans||strip(p.pattern))}</p>`:''}${p.nuance?`<p>${esc(p.nuance)}</p>`:''}<button class="chip jp" data-open="${esc(p.id)}">Open ${esc(p.pattern)}</button>`}}
const chunksOf=it=>['a','b','c','d'].map(k=>it['chunk_'+k]||'');
function parseStar(s){const re=/[＿_]*★[＿_]*|[＿_]+[0-9０-９]?[＿_]*/g;const parts=[];let last=0,m,n=0,star=-1;
  while((m=re.exec(s))){parts.push({t:s.slice(last,m.index)});if(m[0].includes('★'))star=n;parts.push({slot:n++});last=re.lastIndex}parts.push({t:s.slice(last)});
  return n===4&&star>=0?{parts,star}:null}
const orderOf=it=>String(it.correct_order||'').toUpperCase().replace(/[^A-D]/g,'').split('').map(c=>c.charCodeAt(0)-65);
function starSentence(it,fill){const ps=parseStar(it.sentence_with_4_slots||'');if(!ps)return esc(it.sentence_with_4_slots);
  return ps.parts.map(x=>x.t!=null?esc(x.t):`<span class="slot ${x.slot===ps.star?'star':''}">${fill?esc(fill[x.slot]||''):''}</span>`).join('')}
const starIn=s=>{const p=D.res(s.key_pattern_id||'');return!p||inCap(p.level)};
function genStarMCQ(row){const it=row||wpick(D.star.filter(s=>orderOf(s).length===4&&starIn(s)),s=>'st:'+s.item_id);if(!it)return null;const ch=chunksOf(it),ord=orderOf(it);
  const ans='ABCD'.indexOf(String(it.star_answer||'').trim().toUpperCase().charAt(0));const filled=ord.map(i=>ch[i]);
  return{mode:'star',keys:['st:'+it.item_id],dim:'order',meta:'★ ordering · which chunk lands on ★?',promptHTML:`<div class="slots jp">${starSentence(it)}</div>`,
    ask:'Order the four chunks in your head. Which one goes in the ★ slot?',opts:ch.map((c,i)=>({id:i,label:'ABCD'[i]+'  '+c})),ans:ans<0?0:ans,
    why:i=>{const st=(parseStar(it.sentence_with_4_slots||'')||{}).star,pos=ord.indexOf(i),right=ord[st];return`<p><span class="jp">${esc(ch[i])}</span> goes in slot ${pos+1}, but ★ is slot ${st+1}. ★ takes <span class="jp">${esc(ch[right])}</span>${st>0?`, which has to follow <span class="jp">${esc(ch[ord[st-1]])}</span>`:''}${st<3?` and lead into <span class="jp">${esc(ch[ord[st+1]])}</span>`:''}.</p>${it.hint?`<p><b>Key link:</b> ${esc(it.hint)}</p>`:''}`},
    explain:()=>`<div class="slots jp">${starSentence(it,filled)}</div><p>Order: <b>${esc(it.correct_order)}</b>${it.hint?` · ${esc(it.hint)}`:''}</p>${it.key_pattern_id&&D.res(it.key_pattern_id)?`<button class="chip jp" data-open="${esc(D.res(it.key_pattern_id).id)}">${esc(D.res(it.key_pattern_id).pattern)}</button>`:''}`}}
const EDIMS=['connection','formality','polarity','main_clause','subject','tense','particle'];
function genError(target){const es=D.errors.filter(e=>{const p=D.res(e.pattern_id);return target?p===target||e===target:!p||inCap(p.level)});const e=wpick(es,e=>'e:'+e.item_id);if(!e)return null;
  const right=normDim(e.violated_dimension);const opts=EDIMS.map(d=>({id:d,label:DIMS[d]}));let ans=EDIMS.indexOf(right);if(ans<0){opts.push({id:right,label:DIMS[right]||right});ans=opts.length-1}
  const p=D.res(e.pattern_id);
  return{mode:'errors',keys:['e:'+e.item_id,p&&'p:'+p.id],cluster:p&&p.cluster,dim:right,meta:'Error hunt · one mistake in this sentence',
    promptHTML:`<span class="jp">${esc(e.wrong_sentence)}</span>`,ask:'Which dimension does the mistake break?',opts,ans,
    speak:String(e.wrong_sentence||'').replace(e.wrong_part,e.corrected_part),
    why:i=>{const d=opts[i].id;return`<p>It is not a <b>${esc(DIMS[d]||d)}</b> problem (${esc(DIMHELP[d]||d)}). That part of the sentence is not what breaks.</p><p>The broken part is <b>${esc(DIMS[right]||right)}</b> (${esc(DIMHELP[right]||right)}): <span class="jp">「${esc(e.wrong_part)}」</span> has to become <span class="jp">「${esc(e.corrected_part)}」</span>. ${esc(e.explanation)}</p>`},
    explain:()=>`<p class="jp sent">${esc(e.wrong_sentence).replace(esc(e.wrong_part),`<del>${esc(e.wrong_part)}</del> <ins>${esc(e.corrected_part)}</ins>`)}</p><p>${esc(e.explanation)}</p>${p?`<button class="chip jp" data-open="${esc(p.id)}">${esc(p.pattern)}</button>`:''}`}}
/* vocab (rows with a level column follow the level filter) */
const vIn=r=>!r.level||inCap(r.level);
function genHomo(row){const r=row||wpick(D.homo.filter(vIn),r=>'h:'+r.reading);if(!r)return null;const ws=[[r.word1,r.meaning1],[r.word2,r.meaning2],[r.word3,r.meaning3]].filter(w=>w[0]);if(ws.length<2)return null;
  const ti=rnd(ws.length),opts=shuffle(ws.map(w=>({id:w[0],label:w[0]}))),ans=opts.findIndex(o=>o.id===ws[ti][0]);
  const ex1=r.example_jp_for_word1||'';const ctx=ti===0&&ex1.includes(r.word1)?ex1.replace(r.word1,`【${r.reading}】`):'';
  return{mode:'vocab',keys:['h:'+r.reading],dim:'vocab',meta:'表記 · same reading, different kanji',promptHTML:`<span class="jp">${esc(r.reading)}</span><span class="sub">${esc(ws[ti][1])}${ctx?' · '+esc(ctx):''}</span>`,
    ask:'Which spelling matches this meaning?',opts,ans,speak:r.reading,why:i=>{const w=ws.find(w=>w[0]===opts[i].id);return`<p>${J(w[0])} reads the same but means “${esc(w[1])}”. The question asks for “${esc(ws[ti][1])}”, which is written ${J(ws[ti][0])}.</p>`},explain:()=>ws.map(w=>`<p><b class="jp">${esc(w[0])}</b> ${esc(w[1])}</p>`).join('')}}
function genLook(row){const r=row||wpick(D.look.filter(vIn),r=>'k:'+r.kanji_set);if(!r)return null;const ks=kanjiOf(r.kanji_set),ws=list(r.common_word_each);
  const cands=ks.map((k,i)=>[k,ws[i]]).filter(([k,w])=>w&&w.includes(k));if(!cands.length||ks.length<2)return null;const[k,w]=pick(cands);
  const opts=shuffle(ks).map(x=>({id:x,label:x})),ans=opts.findIndex(o=>o.id===k);
  return{mode:'vocab',keys:['k:'+r.kanji_set],dim:'vocab',meta:'Look-alike kanji',promptHTML:`<span class="jp">${esc(w.replace(k,'□'))}</span>`,ask:'Which kanji completes the word?',opts,ans,why:i=>{const M={};String(r.meanings||'').split(/[,，]/).forEach(x=>{const[a,b]=x.split('=');if(b)M[a.trim()]=b});const x=opts[i].id,own=ws[ks.indexOf(x)];return`<p>${J(x)} means “${esc(M[x]||'?')}”${own?`, as in ${J(own)}`:''}. The word ${J(w)} needs ${J(k)}, “${esc(M[k]||'?')}”.</p>${r.memory_hook?`<p><b>Remember:</b> ${esc(r.memory_hook)}</p>`:''}`},
    explain:()=>`<p class="jp sent">${esc(w)}</p><p>${esc(r.readings)} · ${esc(r.meanings)}</p>${r.memory_hook?`<p class="rule">${esc(r.memory_hook)}</p>`:''}`}}
function genAffix(row){const rs=D.affix.filter(r=>r.affix&&(vIn(r)||r===row));const r=row||wpick(rs,r=>'a:'+r.affix);if(!r)return null;const a=strip(r.affix).replace(/[〜~～]$/,'');
  const exs=[r.ex1,r.ex2,r.ex3].filter(x=>x&&x.includes(a));if(!exs.length||!a)return null;const ex=pick(exs);
  const same=rs.filter(x=>x!==r&&x.position===r.position).map(x=>strip(x.affix).replace(/[〜~～]$/,'')).filter(x=>x&&x!==a&&!exs.some(e=>e.replace(a,x)===e));
  const conf=list(r.confusable_affix).map(x=>strip(x).replace(/[〜~～]$/,'')).filter(x=>x&&x!==a);
  const ds=uniq([...conf,...shuffle(same)]).slice(0,3);if(ds.length<2)return null;
  const opts=shuffle([a,...ds]).map(x=>({id:x,label:x})),ans=opts.findIndex(o=>o.id===a);
  return{mode:'vocab',keys:['a:'+r.affix],dim:'vocab',meta:'語形成 · prefix/suffix',promptHTML:`<span class="jp">${esc(ex.replace(a,'□'))}</span><span class="sub">meaning: ${esc(r.meaning_en)}</span>`,ask:'Which affix completes the word?',opts,ans,why:i=>{const x=opts[i].id,o=D.affix.find(y=>strip(y.affix).replace(/[〜~～]$/,'')===x);return`<p>${J(x)}${o?` means “${esc(o.meaning_en)}” (as in <span class="jp">${esc(o.ex1)}</span>; attaches to ${esc(o.attaches_to)})`:''}. Here the meaning needed is “${esc(r.meaning_en)}”, so the word is <span class="jp">${esc(ex)}</span>, with ${J(a)}.</p>${r.distinction?`<p><b>How to tell:</b> ${esc(r.distinction)}</p>`:''}`},
    explain:()=>`<p><b class="jp">${esc(r.affix)}</b> (${esc(r.reading)}) ${esc(r.meaning_en)} · attaches to ${esc(r.attaches_to)}</p><p class="jp">${[r.ex1,r.ex2,r.ex3].filter(Boolean).map(esc).join('、')}</p>${r.distinction?`<p class="rule">vs ${esc(r.confusable_affix)}: ${esc(r.distinction)}</p>`:''}`}}
function genKeigo(row){const ks=D.keigo.filter(r=>vIn(r)||r===row);const r=row||wpick(ks,r=>'kg:'+r.plain);if(!r)return null;let col=Math.random()<.5?'sonkeigo':'kenjougo';if(!nn(r[col]))col=col==='sonkeigo'?'kenjougo':'sonkeigo';const oth=col==='sonkeigo'?'kenjougo':'sonkeigo';const right=nn(r[col]);if(!right)return null;
  const ds=uniq([nn(r[oth]),...shuffle(ks.filter(x=>x!==r).map(x=>nn(x[col])))].filter(x=>x&&x!==right)).slice(0,3);
  const opts=shuffle([right,...ds]).map(x=>({id:x,label:x})),ans=opts.findIndex(o=>o.id===right);
  return{mode:'vocab',keys:['kg:'+r.plain+col],dim:'keigo',meta:'敬語',promptHTML:`<span class="jp">${esc(r.plain)}</span><span class="sub">${col==='sonkeigo'?'尊敬語: raise the other person':'謙譲語: lower yourself'}</span>`,
    ask:'Pick the correct form.',opts,ans,why:i=>{const x=opts[i].id,K={sonkeigo:'尊敬語 (raises the other person)',kenjougo:'謙譲語 (lowers yourself)'};let from='';for(const y of D.keigo)for(const c in K)if(!from&&nn(y[c])===x)from=`<p>${J(x)} is the ${K[c]} form of ${J(y.plain)}.</p>`;return from+`<p>You need the ${K[col]} form of ${J(r.plain)}: ${J(right)}.</p>${r.common_trap?`<p><b>Trap:</b> ${esc(r.common_trap)}</p>`:''}`},explain:()=>`<p class="jp">尊敬 <b>${esc(r.sonkeigo)}</b> · 謙譲 <b>${esc(r.kenjougo)}</b> · 丁寧 ${esc(r.teineigo)}</p>${r.common_trap?`<p class="trap">${esc(r.common_trap)}</p>`:''}`}}
function genSpoken(row){const sp=D.spoken.filter(r=>vIn(r)||r===row);const r=row||wpick(sp,r=>'sp:'+r.spoken);if(!r)return null;const fwd=Math.random()<.6,[a,b]=fwd?['spoken','full_form']:['full_form','spoken'];
  const ds=uniq(shuffle(sp.filter(x=>x!==r).map(x=>x[b])).filter(x=>x&&x!==r[b])).slice(0,3);if(ds.length<2)return null;
  const opts=shuffle([r[b],...ds]).map(x=>({id:x,label:x})),ans=opts.findIndex(o=>o.id===r[b]);
  return{mode:'vocab',keys:['sp:'+r.spoken],dim:'spoken',meta:'聴解 · spoken forms',promptHTML:`<span class="jp">${esc(r[a])}</span><span class="sub">${fwd?'What is the full form?':'How does it sound in casual speech?'}</span>`,
    opts,ans,speak:r.example_spoken||r.spoken,why:i=>{const x=opts[i].id,o=D.spoken.find(y=>y[b]===x);return`<p>${J(x)}${o?` goes with ${J(o[a])} (“${esc(o.meaning_en)}”)`:''}. ${J(r[a])} (“${esc(r.meaning_en)}”) goes with ${J(r[b])}.</p>`},explain:()=>`<p>${esc(r.meaning_en)}</p>${r.example_spoken?`<p class="jp sent">${esc(r.example_spoken)}</p>`:''}`}}
const VSUB={all:['All',null],homo:['表記',genHomo],look:['似た漢字',genLook],affix:['語形成',genAffix],keigo:['敬語',genKeigo],spoken:['話し言葉',genSpoken]};
let vsub='all';
function genVocab(){const gens=vsub==='all'?Object.values(VSUB).map(v=>v[1]).filter(Boolean):[VSUB[vsub][1]];for(const g of shuffle(gens)){for(let k=0;k<4;k++){const q=g();if(q)return q}}return null}
/* One question about one pattern, in whichever drill can ask it. The question records exactly what that drill records. */
function genPattern(p){for(const g of shuffle([genDuel,genDuel,genSieve,genConnect,genError])){const q=g(p);if(q)return q}return null}
/* The same item again, from its progress key. */
function genKey(key){const i=key.indexOf(':'),k=key.slice(0,i),id=key.slice(i+1);
  if(k==='p')return D.byId[id]?genPattern(D.byId[id]):null;
  if(k==='st'){const it=D.star.find(x=>x.item_id===id);return it&&orderOf(it).length===4?genStarMCQ(it):null}
  if(k==='e'){const e=D.errors.find(x=>x.item_id===id);return e?genError(e):null}
  const T={h:[D.homo,'reading',genHomo],k:[D.look,'kanji_set',genLook],a:[D.affix,'affix',genAffix],sp:[D.spoken,'spoken',genSpoken]}[k];
  if(T){const r=T[0].find(x=>x[T[1]]===id);return r?T[2](r):null}
  if(k==='kg'){const r=D.keigo.find(x=>id===x.plain+'sonkeigo'||id===x.plain+'kenjougo');return r?genKeigo(r):null}
  return null}

/* ---------- views ---------- */
const VIEWS={
 mix:'Mix',weak:'Weak spots',again:'Missed today',duel:'Twin duel',sieve:'Sieve',connect:'Connection',sort:'Cluster sort',ladder:'Formality ladder',errors:'Error hunt',star:'★ Order',exam:'Exam sim',vocab:'Vocab & keigo',
 map:'Map',diff:'Compare',rules:'Rules',tables:'Tables',today:'Today',stats:'Stats',panic:'Panic sheet',data:'Data'};
const INTRO={exam:'20 mixed questions at JLPT pace. Running out of time counts as a miss.',
 map:'Every pattern by meaning. Tap one for its card.',diff:'Up to 4 patterns side by side. Highlighted rows separate them.',rules:'Elimination shortcuts and the rule for every confusable group.',
 tables:'Reference tables from the dataset.',stats:'Accuracy is over the last 30 days. Mastered means right twice in a row.',panic:'One page of your weakest points, built from your misses.',data:'What is loaded, importing and resetting.'};
/* A drill's name is already on the button above it, so only the other views carry a title. */
const head=k=>`<div class="vh"><h1>${VIEWS[k]}</h1>${INTRO[k]?`<p>${INTRO[k]}</p>`:''}</div>`;
function drill(mode,gen,none=()=>emptyMsg){main.innerHTML='<div id="host"></div>';const go=()=>{const q=nextFrom(mode,gen);if(!q){Q=null;$('#host').innerHTML=none();return}q.mode=mode;mcq(q,$('#host'))};NEXT=go;go()}

/* Weak spots: the patterns he misses most (domain/dojoWeak.ts), asked by any drill that fits. */
function viewWeak(){let last=null;
  drill('weak',()=>{for(let i=0;i<6;i++){const p=drawWeak(weakPool(S,D.res),last,Math.random());if(!p)return null;last=p.id;const q=genPattern(p);
      if(q){const it=S.items['p:'+p.id];q.meta=`${p.level} · missed ${it.w} of ${Math.max(it.s,it.w)}`;return q}}return null},
    ()=>`<div class="card empty"><h2>No weak spots in this range</h2><p>A pattern lands here after two misses and leaves after two right answers in a row.</p><div class="acts"><a class="btn pri" href="#/d/mix">Practise Mix</a><button class="btn" data-filter>Change the filter</button></div></div>`)}
/* Today's misses, each asked once more. */
function viewAgain(){const left=shuffle(missedToday(S,today()).map(x=>x.key));const had=left.length;
  drill('again',()=>{while(left.length){const q=genKey(left.shift());if(q)return q}const r=retry.again||[];return r.length?r.shift().q:null},
    ()=>`<div class="card empty"><h2>${had?'All asked again':'Nothing missed today'}</h2><div class="acts"><a class="btn pri" href="#/d/mix">Practise Mix</a><a class="btn" href="#/d/today">Today</a></div></div>`)}


function viewVocab(){main.innerHTML=`<div class="chips line" id="vs">${Object.entries(VSUB).map(([k,v])=>`<button class="chip ${k===vsub?'on':''}" data-vs="${k}">${v[0]}</button>`).join('')}</div><div id="host"></div>`;
  $('#vs').onclick=e=>{const b=e.target.closest('[data-vs]');if(!b)return;vsub=b.dataset.vs;viewVocab()};
  const go=()=>{const q=genVocab();if(!q){Q=null;$('#host').innerHTML=emptyMsg;return}mcq(q,$('#host'))};NEXT=go;go()}

function viewStar(mix){Q=null;if(!mix)main.innerHTML='<div id="host"></div>';
  const go=()=>{const items=D.star.filter(s=>parseStar(s.sentence_with_4_slots||'')&&orderOf(s).length===4&&starIn(s));
    let it=null;const r=retry.star2||(retry.star2=[]);r.forEach(x=>x.due--);const ri=r.findIndex(x=>x.due<=0);it=ri>=0?r.splice(ri,1)[0].q:wpick(items,s=>'st:'+s.item_id);
    if(!it){if(mix)return false;$('#host').innerHTML=emptyMsg;return}
    const ch=chunksOf(it),ord=orderOf(it),ps=parseStar(it.sentence_with_4_slots);let fill=[null,null,null,null],fin=false,fresh=true;
    const draw=()=>{$('#host').innerHTML=`<div class="card ${fresh?'enter':''}" id="card">${qline('★ ordering')}
      <div class="slots jp">${ps.parts.map(x=>x.t!=null?esc(x.t):`<span class="slot ${x.slot===ps.star?'star':''} ${fin?(fill[x.slot]===ord[x.slot]?'ok':'bad'):''}" data-slot="${x.slot}">${fill[x.slot]!=null?esc(ch[fill[x.slot]]):''}</span>`).join('')}</div>
      ${fin?'':`<p class="ask">Tap chunks in order. Tap a filled slot to empty it.</p>
      <div class="chips">${ch.map((c,i)=>`<button class="chip jp" data-ch="${i}" ${fill.includes(i)?'disabled':''}>${'ABCD'[i]} ${esc(c)}</button>`).join('')}</div>`}
      ${fin&&fill.some((f,i)=>f!==ord[i])?whyBox(starWhy()):''}
      ${fin?`<div class="explain"><p class="jp sent">${starSentence(it,ord.map(i=>ch[i]))}</p><p>Order <b>${esc(it.correct_order)}</b> · ★ = <b>${esc(it.star_answer)}</b>${it.hint?' · '+esc(it.hint):''}</p>${it.key_pattern_id&&D.res(it.key_pattern_id)?`<button class="chip jp" data-open="${esc(D.res(it.key_pattern_id).id)}">${esc(D.res(it.key_pattern_id).pattern)}</button>`:''}</div>`:''}
      <div class="foot">${VERDICT}<div class="acts"><span class="grow"></span>${fin?'<button class="btn pri" id="nxt">Next <kbd>Space</kbd></button>':`<button class="btn pri" id="chk" ${fill.includes(null)?'disabled':''}>Check <kbd>Enter</kbd></button>`}</div></div></div>`;fresh=false;sessShow('star');
      if(fin){const okAll=fill.every((f,i)=>f===ord[i]),okStar=fill[ps.star]===ord[ps.star];stamp(okStar,false,okStar&&!okAll?'★ is right, the order is not':okStar?'':`★ is <b class="jp">${esc(ch[ord[ps.star]])}</b>`);reveal($('#host .explain'))}};
    function starWhy(){const n=fill.findIndex((f,i)=>f!==ord[i]),C=i=>`<span class="jp">${esc(ch[i])}</span>`,kp=it.key_pattern_id&&D.res(it.key_pattern_id);
      return`<p>Your order first breaks at slot ${n+1}: you put ${C(fill[n])} there, but ${n?`after ${C(ord[n-1])} comes`:'the sentence starts with'} ${C(ord[n])}.</p>${it.hint?`<p><b>Key link:</b> ${esc(it.hint)}</p>`:''}${kp?`<p>${J(kp.pattern)} attaches to ${esc(kp.conn.map(cl).join(' ｜ '))} and means “${esc(kp.meaning)}”.</p>`:''}`}
    const check=()=>{if(fill.includes(null)||fin)return;fin=true;const okStar=fill[ps.star]===ord[ps.star];record(['st:'+it.item_id],okStar,{dim:'order'});
      if(!okStar)r.push({q:it,due:3});const s=sess.star||(sess.star={n:0,c:0});s.n++;if(okStar)s.c++;draw()};
    $('#host').onclick=e=>{const c=e.target.closest('[data-ch]'),sl=e.target.closest('[data-slot]');
      if(c&&!fin){const i=fill.indexOf(null);if(i>=0){fill[i]=+c.dataset.ch;draw()}}else if(sl&&!fin){fill[+sl.dataset.slot]=null;draw()}
      else if(e.target.closest('#chk'))check();else if(e.target.closest('#nxt'))advance(mix||go)};
    KEY=e=>{if(/^[1-4]$/.test(e.key)&&!fin){const i=fill.indexOf(null),c=+e.key-1;if(i>=0&&!fill.includes(c)){fill[i]=c;draw()}return true}
      if(e.key==='Enter'||e.key===' '){e.preventDefault();fin?advance(mix||go):check();return true}if(e.key==='Backspace'&&!fin){const i=fill.map(x=>x!=null).lastIndexOf(true);if(i>=0){fill[i]=null;draw()}return true}};
    draw();return true};
  return go()}

let hardSort=false;
function viewSort(mix){Q=null;const empty=()=>{if(!mix)$('#host').innerHTML=emptyMsg;return false};
  if(!mix){main.innerHTML=`<label class="gs"><input type="checkbox" id="hard" ${hardSort?'checked':''}> Hard: sub-meanings inside one cluster</label><div id="host"></div>`;
  $('#hard').onchange=e=>{hardSort=e.target.checked;viewSort()}}
  const go=()=>{const ps=pool(false);let buckets,cards,lab;
    if(hardSort){const byC={};ps.filter(p=>p.sub).forEach(p=>{(byC[p.cluster]=byC[p.cluster]||{});(byC[p.cluster][p.sub]=byC[p.cluster][p.sub]||[]).push(p)});
      const ok=Object.entries(byC).filter(([c,s])=>Object.keys(s).length>=3);if(!ok.length)return empty();
      const[c,subs]=pick(ok);buckets=shuffle(Object.keys(subs)).slice(0,3);cards=shuffle(buckets.flatMap(b=>shuffle(subs[b]).slice(0,2)));lab=p=>p.sub;
    }else{const byC={};ps.filter(p=>p.cluster!=='other').forEach(p=>(byC[p.cluster]=byC[p.cluster]||[]).push(p));
      buckets=shuffle(Object.keys(byC).filter(c=>byC[c].length>=2)).slice(0,3);if(buckets.length<2)return empty();
      cards=shuffle(buckets.flatMap((b,i)=>shuffle(byC[b]).slice(0,i?2:3)));lab=p=>p.cluster}
    const place={};let sel=null,fin=false,fresh=true;
    const draw=()=>{const loose=cards.filter(p=>!place[p.id]);
      $('#host').innerHTML=`<div class="card ${fresh?'enter':''}" id="card">${qline('Tap a card, then its group')}<div class="chips">${loose.map(p=>`<button class="chip jp ${sel===p.id?'sel':''}" data-c="${esc(p.id)}">${esc(p.pattern)}</button>`).join('')||'<span class="mute">All placed.</span>'}</div>
      <div class="buckets">${buckets.map(b=>`<div class="bucket ${sel?'hot':''}" data-b="${esc(b)}"><h4>${esc(groupName(b))}</h4><div class="chips">${cards.filter(p=>place[p.id]===b).map(p=>`<button class="chip jp ${fin?(lab(p)===b?'ok':'bad'):''}" data-c="${esc(p.id)}">${esc(p.pattern)}</button>`).join('')}</div></div>`).join('')}</div>
      ${fin?`<div class="explain">${cards.filter(p=>place[p.id]!==lab(p)).map(p=>`<p class="why"><b class="jp">${esc(p.pattern)}</b> belongs in <b>${esc(groupName(lab(p)))}</b>, not <b>${esc(groupName(place[p.id]))}</b>. It means “${esc(p.meaning)}”.${p.nuance?' '+esc(p.nuance):''} Same group: ${cards.filter(c=>c.id!==p.id&&lab(c)===lab(p)).map(c=>J(c.pattern)+' ('+esc(c.meaning)+')').join(', ')||'no other card here'}.</p>`).join('')||'<p>All correct.</p>'}</div>`:''}
      <div class="foot">${VERDICT}<div class="acts"><span class="grow"></span>${fin?'<button class="btn pri" id="nxt">Next <kbd>Space</kbd></button>':`<button class="btn pri" id="chk" ${loose.length?'disabled':''}>Check <kbd>Enter</kbd></button>`}</div></div></div>`;fresh=false;sessShow('sort');
      if(fin){const n=cards.filter(p=>place[p.id]===lab(p)).length;stamp(n===cards.length,false,n===cards.length?'':`${n} of ${cards.length} placed right`);reveal($('#host .explain'))}};
    const check=()=>{if(fin||cards.some(p=>!place[p.id]))return;fin=true;let n=0;for(const p of cards){const ok=place[p.id]===lab(p);if(ok)n++;record(['p:'+p.id],ok,{dim:'cluster',cluster:p.cluster})}
      const s=sess.sort||(sess.sort={n:0,c:0});s.n+=cards.length;s.c+=n;draw()};
    $('#host').onclick=e=>{if(fin){if(e.target.closest('#nxt'))advance(mix||go);return}const c=e.target.closest('[data-c]'),b=e.target.closest('[data-b]');
      if(c){const id=c.dataset.c;if(place[id]){delete place[id];sel=id}else sel=sel===id?null:id;draw()}else if(b&&sel){place[sel]=b.dataset.b;sel=null;draw()}else if(e.target.closest('#chk'))check()};
    KEY=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fin?advance(mix||go):check();return true}};draw();return true};
  return go()}

function viewLadder(mix){Q=null;if(!mix)main.innerHTML='<div id="host"></div>';
  const go=()=>{/* only patterns that mean the same thing, one per formality level */
    const rungs=e=>{const byF={};shuffle(e.ids.map(D.res).filter(p=>p&&p.form&&inCap(p.level))).forEach(p=>{if(!byF[p.form])byF[p.form]=p});return Object.values(byF)};
    let ok=D.eq.filter(e=>rungs(e).length>=2);
    if(S.prefs.miss){const m=ok.filter(e=>e.ids.some(id=>missed('p:'+id)));if(m.length)ok=m}
    if(!ok.length){if(mix)return false;$('#host').innerHTML=emptyMsg;return}
    const e=wpick(ok,e=>'eq:'+e.meaning),set=shuffle(shuffle(rungs(e)).slice(0,4)),c=set[0].cluster;
    let order=[],fin=false,fresh=true;
    const draw=()=>{$('#host').innerHTML=`<div class="card ladder ${fresh?'enter':''}" id="card">${qline('Formality ladder')}<div class="prompt">${esc(e.meaning)}</div><p class="ask">Tap from most casual to most formal or written.</p>
      <div class="opts">${set.map(p=>{const i=order.indexOf(p.id);return`<button class="opt ${fin?(okAt(p)?'ok':'bad'):''}" data-l="${esc(p.id)}" ${fin?'disabled':''}><span class="bub">${i>=0?i+1:''}</span><span class="ol jp">${esc(p.pattern)} ${polB(p)} <span class="lv">${fin?esc(p.form+' '+FORM[p.form]+' · '+p.meaning):''}</span></span></button>`}).join('')}</div>
      ${fin&&!set.every(okAt)?whyBox(ladderWhy()):''}
      ${fin?`<div class="explain"><p>Correct order: ${[...set].sort((x,y)=>x.form-y.form).map(p=>`<b class="jp">${esc(p.pattern)}</b>`).join(' → ')}</p></div>`:''}
      <div class="foot">${VERDICT}<div class="acts"><button class="btn" id="undo" ${fin?'hidden':''} ${order.length?'':'disabled'}>Undo</button><span class="grow"></span>${fin?'<button class="btn pri" id="nxt">Next <kbd>Space</kbd></button>':''}</div></div></div>`;fresh=false;sessShow('ladder');
      if(fin){stamp(set.every(okAt),false);reveal($('#host .explain'))}};
    function ladderWhy(){const m=order.map(id=>set.find(p=>p.id===id)),o=[];for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)if(m[i].form>m[j].form)o.push(`<p>You put ${J(m[i].pattern)} as more casual than ${J(m[j].pattern)}, but it is the more formal one: ${m[i].form}/5 ${FORM[m[i].form]} against ${m[j].form}/5 ${FORM[m[j].form]}.${m[i].nuance?' '+J(m[i].pattern)+': '+esc(m[i].nuance):''}</p>`);return o.join('')}
    const sorted=()=>[...set].sort((x,y)=>x.form-y.form);const okAt=p=>sorted()[order.indexOf(p.id)].form===p.form;
    const finish=()=>{fin=true;const ok=set.every(okAt);record(['eq:'+e.meaning,'l:'+set.map(p=>p.id).join()],ok,{dim:'formality',cluster:c});const s=sess.ladder||(sess.ladder={n:0,c:0});s.n++;if(ok)s.c++;draw()};
    $('#host').onclick=e=>{const b=e.target.closest('[data-l]');if(b&&!fin&&!order.includes(b.dataset.l)){order.push(b.dataset.l);if(order.length===set.length)finish();else draw()}
      else if(e.target.closest('#undo')){order.pop();draw()}else if(e.target.closest('#nxt'))advance(mix||go)};
    KEY=e=>{if(fin&&(e.key===' '||e.key==='Enter')){e.preventDefault();advance(mix||go);return true}if(!fin&&/^[1-4]$/.test(e.key)){const p=set[+e.key-1];if(p&&!order.includes(p.id)){order.push(p.id);order.length===set.length?finish():draw()}return true}};draw();return true};
  return go()}

/* Mix: every drill type shuffled into one stream */
const MIXW=[['duel',3],['sieve',2],['connect',2],['errors',1],['star',1.5],['sort',1],['ladder',1],['vocab',1.5]];
const MGEN={duel:genDuel,sieve:genSieve,connect:genConnect,errors:genError,vocab:genVocab};
const MROUND={star:viewStar,sort:viewSort,ladder:viewLadder};
function viewMix(){Q=null;MIXING=true;MS={n:0,c:0};
  main.innerHTML='<div id="host"></div>';
  const later=()=>setTimeout(()=>{if(MIXING)step()},0);let lastRetry=false;
  const step=()=>{const host=$('#host');if(!host||!MIXING)return;KEY=null;host.onclick=null;Q=null;
    const r=retry.mix||(retry.mix=[]);r.forEach(x=>x.due--);const ri=r.findIndex(x=>x.due<=0);
    if(ri>=0&&!lastRetry){lastRetry=true;const q=r.splice(ri,1)[0].q;mcq(q,host);return}
    lastRetry=false;
    let cands=MIXW.filter(m=>m[0]!==mixLast);
    while(cands.length){let t=Math.random()*cands.reduce((a,m)=>a+m[1],0),m=cands[cands.length-1];
      for(const c of cands){t-=c[1];if(t<=0){m=c;break}}
      const k=m[0];
      if(MGEN[k]){let q=null;for(let i=0;i<4&&!q;i++)q=MGEN[k]();
        if(q){q.mode='mix';q.mixKind=k;mixLast=k;mcq(q,host);return}}
      else{host.onclick=null;KEY=null;if(MROUND[k](later)){mixLast=k;return}}
      cands=cands.filter(x=>x!==m)}
    Q=null;host.innerHTML=emptyMsg};
  NEXT=step;step()}

let EX=null;
function viewExam(){Q=null;clearInterval(TM);
  const sec=+((D.exam.find(r=>/文法形式/.test(r.question_type_jp||''))||{}).recommended_seconds_per_question)||36;
  const info=D.exam.filter(r=>/timing|pass|format/i.test(r.question_type_en||''));
  main.innerHTML=head('exam')+`<div class="card"><p>20 questions: about 12 twin duels, 4 error hunts and 4 ★ items. <b>${sec}s</b> each, the pace for 文法形式の判断.</p>
    <div class="acts big"><button class="btn pri" id="go">Start <kbd>Enter</kbd></button></div>
    ${info.length?`<div class="scroll"><table class="stack"><thead><tr><th>Item</th><th>Detail</th><th>Strategy</th></tr></thead><tbody>${info.map(r=>`<tr><td>${esc(r.question_type_en)}</td><td>${esc([r.section,r.question_type_jp,r.num_questions,r.what_it_tests].filter(Boolean).join(' · '))}</td><td>${esc(r.top_strategy)}</td></tr>`).join('')}</tbody></table></div>`:''}</div>`;
  const start=()=>{const qs=[];const add=(g,n)=>{for(let i=0,t=0;i<n&&t<n*5;t++){const q=g();if(q){qs.push(q);i++}}};add(genError,4);add(genStarMCQ,4);add(genDuel,20-qs.length);
    EX={qs:shuffle(qs),i:0,res:[]};main.innerHTML='<div class="timer"><i id="tb"></i></div><div id="host"></div>';NEXT=()=>{if(EX&&done){EX.i++;run()}};run()};
  const run=()=>{if(EX.i>=EX.qs.length)return results();const q=EX.qs[EX.i];q.mode='exam';q.noGuess=true;
    q.after=(ok,i)=>EX.res.push({q,ok,t:Math.min(sec,(Date.now()-q.t0)/1000)});mcq(q,$('#host'));
    $('#sess').textContent=`${EX.i+1}/${EX.qs.length}`;const tb=$('#tb');clearInterval(TM);
    TM=setInterval(()=>{const f=(Date.now()-q.t0)/1000/sec;tb.style.width=Math.max(0,100-f*100)+'%';tb.classList.toggle('late',f>.75);if(f>=1)answer(-1)},100)};
  const results=()=>{clearInterval(TM);Q=null;const n=EX.res.filter(r=>r.ok).length,avg=EX.res.reduce((a,r)=>a+r.t,0)/Math.max(1,EX.res.length);
    const md={};EX.res.filter(r=>!r.ok).forEach(r=>{const d=r.q.dim||'meaning';md[d]=(md[d]||0)+1});
    main.innerHTML=head('exam')+`<div class="card"><div class="prompt"><b>${n}/${EX.res.length}</b> correct · ${avg.toFixed(1)}s average</div>
     ${Object.keys(md).length?`<p class="ask">Misses by type</p><div class="rows">${Object.entries(md).sort((a,b)=>b[1]-a[1]).map(([d,c])=>`<div class="rowbar"><span>${esc(DIMS[d]||d)}</span><span class="t"><i style="width:${100*c/EX.res.length}%"></i></span><span class="n">${c}</span></div>`).join('')}</div>`:''}
     <div class="acts"><a class="btn" href="#/d/today">Today</a><span class="grow"></span><button class="btn pri" id="again">Again</button></div></div>`;
    $('#again').onclick=start;EX=null};
  $('#go').onclick=start;KEY=e=>{if(!EX&&e.key==='Enter'&&$('#go')){start();return true}}}

/* Map filters, set in the same sheet as the level: cluster, formality, polarity, main clause, connection. */
const MF={c:'',f:'',pl:'',m:'',n:''};
const FM=()=>{const pres=k=>uniq(D.patterns.flatMap(p=>[].concat(k(p)))).filter(Boolean).sort();
  return[['c','Meaning cluster',D.clusters.map(c=>[c,groupName(c)])],['f','Formality',[1,2,3,4,5].map(f=>[String(f),FORM[f]])],['pl','Polarity',[['+','good outcome'],['-','bad outcome'],['0','neutral']]],
    ['m','Main clause',pres(p=>p.main).map(m=>[m,MAIN[m]||m])],['n','Connection',pres(p=>p.conn).map(c=>[c,cl(c).split(/\n| \(/)[0]])]]};
let mapQ='';
function viewMap(){Q=null;
  main.innerHTML=head('map')+`<div class="filters"><input id="fq" type="search" placeholder="Search 〜うちに, while, before…" aria-label="Search patterns" value="${esc(mapQ)}"></div><div class="tray" id="tray"></div><div id="grid"></div>`;
  const draw=()=>{mapQ=$('#fq').value;const q=norm(mapQ),{c,f,pl,m,n}=MF;
    const a=pool(false).filter(p=>(!q||norm(p.pattern+p.variants+p.meaning).includes(q))&&(!c||p.cluster===c)&&(!f||p.form==f)&&(!pl||p.pol===pl)&&(!m||p.main.includes(m))&&(!n||p.conn.includes(n)));
    const by={};a.forEach(p=>(by[p.cluster]=by[p.cluster]||[]).push(p));const cs=clusterMastery(S,a).sort((x,y)=>y.total-x.total),open=!!q||a.length<=40;
    $('#grid').innerHTML=cs.map(k=>`<details class="cl" data-k="${esc(k.cluster)}" ${open?'open':''}><summary><span class="cn">${esc(groupName(k.cluster))}</span>${masteryRows.bar(k)}<span class="ct">${k.mastered}/${k.total}</span></summary><div class="pgrid"></div></details>`).join('')
      +(cs.length?`<p class="mute small">The count is patterns right twice in a row, of all in the group. ${masteryRows.legend}</p>`:'<div class="empty">No patterns match.</div>');
    /* A group's cards are drawn when it opens: the whole map is over a thousand. */
    const fill=d=>{const g=d.querySelector('.pgrid');if(d.open&&!g.firstChild)g.innerHTML=by[d.dataset.k].map(pc).join('')};
    $$('#grid details').forEach(d=>{fill(d);d.addEventListener('toggle',()=>fill(d))})};
  $('#fq').addEventListener('input',draw);draw();tray()}
function pc(p){const m=S.items['p:'+p.id];const c=!m?'':m.k>=2?'m-good':m.w>m.c?'m-bad':'m-mid';
  return`<button class="pcard ${c}" data-open="${esc(p.id)}"><span class="pj jp">${esc(p.pattern)}</span><span class="pm">${esc(p.meaning)}</span><span class="pb">${esc(p.level)}${p.form?' · F'+p.form:''}${p.pol==='-'?' · −':p.pol==='+'?' · +':''}${p.sub?' · '+esc(p.sub):''}</span></button>`}
function tray(){const t=$('#tray');if(!t)return;t.innerHTML=S.diff.length?`<b>Compare:</b> ${S.diff.map(id=>{const p=D.res(id);return p?`<button class="chip jp" data-rm="${esc(id)}">${esc(p.pattern)} ×</button>`:''}).join('')}<a class="btn pri" href="#/d/diff">Compare →</a>`:''}

function viewDiff(){Q=null;const gseen=new Set(),gl=D.groups.filter(g=>{const b=g.gid.replace(/[a-z]$/i,'');if(gseen.has(b))return false;gseen.add(b);return true});
  main.innerHTML=head('diff')+`<div class="filters"><input id="dq" type="search" placeholder="Add a pattern: type 〜うちに or 'while'"><select id="dg"><option value="">Load a confusable group…</option>${gl.map((g,i)=>`<option value="${i}">${esc(g.ids.map(x=>(D.res(x)||{pattern:x}).pattern).join(' / '))}</option>`).join('')}</select><button class="btn" id="dclr">Clear</button></div>
   <div class="chips" id="dres"></div><div class="tray" id="tray"></div><div id="dtab"></div><div id="drule"></div>`;
  const draw=()=>{tray();const ps=S.diff.map(D.res).filter(Boolean);$('#dtab').innerHTML=ps.length>=2?diffTable(ps):ps.length===1?dnaCard(ps[0]):'<div class="empty">Add two or more patterns, or load a group.</div>'};
  $('#dq').oninput=e=>{const q=norm(e.target.value);$('#dres').innerHTML=q?D.patterns.filter(p=>norm(p.pattern+p.variants+p.meaning).includes(q)).slice(0,10).map(p=>`<button class="chip jp" data-add="${esc(p.id)}">+ ${esc(p.pattern)} <span class="mute">${esc(p.meaning)}</span></button>`).join(''):''};
  $('#dg').onchange=e=>{const g=gl[+e.target.value];if(!g)return;S.diff=g.ids.map(D.res).filter(Boolean).map(p=>p.id).slice(0,4);save();$('#drule').innerHTML=g.rule?`<p class="rule"><b>Rule</b> ${esc(g.rule)}</p>`:'';draw()};
  $('#dclr').onclick=()=>{S.diff=[];save();$('#drule').innerHTML='';draw()};
  main.onclickDiff=draw;draw()}

function viewRules(){Q=null;const gseen=new Set();
  main.innerHTML=head('rules')+`<div class="filters"><input id="rq" type="search" placeholder="Filter rules"></div><div id="rl"></div>`;
  const chipsOf=s=>list(s).map(x=>{const p=D.res(x);return p?`<button class="chip jp" data-open="${esc(p.id)}">${esc(p.pattern)}</button>`:`<span class="b jp">${esc(x)}</span>`}).join(' ');
  const draw=()=>{const q=norm($('#rq').value);const hit=o=>!q||norm(Object.values(o).join(' ')).includes(q);
    const gs=D.groups.filter(g=>{const b=g.gid.replace(/[a-z]$/i,'');if(gseen.has(b+'|'+q))return false;gseen.add(b+'|'+q);return g.rule&&hit({r:g.rule,i:g.ids.join(),p:g.ids.map(x=>(D.res(x)||{}).pattern).join()})});
    $('#rl').innerHTML=`<h3>Elimination shortcuts</h3><div class="heur">${D.heur.filter(hit).map(h=>`<div class="panel"><p><b>If</b> ${esc(h.trigger_in_sentence)}</p><p><b>Eliminate</b> ${chipsOf(h.eliminate_ids)} ${h.keep_ids?`<b>Keep</b> ${chipsOf(h.keep_ids)}`:''}</p><p class="mute">${esc(h.explanation)}</p></div>`).join('')||'<p class="mute">None.</p>'}</div>
     <h3>Confusable groups</h3><div class="heur">${gs.map(g=>`<div class="panel"><p>${chipsOf(g.ids.join(','))} <span class="b">${esc(DIMS[g.dim]||g.dim)}</span></p><p>${esc(g.rule)}</p></div>`).join('')||'<p class="mute">None.</p>'}</div>`;gseen.clear()};
  $('#rq').oninput=draw;draw()}

let tsub=null;
function viewTables(){Q=null;const ks=Object.keys(D.raw).filter(k=>D.raw[k].length);if(!tsub||!ks.includes(tsub))tsub=ks[0];
  main.innerHTML=head('tables')+`<div class="chips line" id="ts">${ks.map(k=>`<button class="chip ${k===tsub?'on':''}" data-ts="${esc(k)}">${esc(k)}</button>`).join('')}</div><div class="filters"><input id="tq" type="search" placeholder="Filter rows"></div><div id="tt"></div>`;
  $('#ts').onclick=e=>{const b=e.target.closest('[data-ts]');if(b){tsub=b.dataset.ts;viewTables()}};
  const draw=()=>{const rows=D.raw[tsub]||[],q=norm($('#tq').value),cols=rows.length?Object.keys(rows[0]):[];const f=rows.filter(r=>!q||norm(Object.values(r).join(' ')).includes(q));
    $('#tt').innerHTML=`<p class="mute">${f.length} rows</p><table class="stack"><thead><tr>${cols.map(c=>`<th>${esc(c.replace(/_/g,' '))}</th>`).join('')}</tr></thead><tbody>${f.map(r=>`<tr>${cols.map(c=>`<td class="jp">${/^https?:\/\//.test(r[c])?`<a href="${esc(r[c])}" target="_blank" rel="noopener">${esc(r[c])}</a>`:esc(r[c])}</td>`).join('')}</tr>`).join('')}</tbody></table>`};
  $('#tq').oninput=draw;draw()}

function weakP(){return weakSpots(S).map(w=>D.byId[w.id]).filter(Boolean)}
/* What was missed today, as rows that open the pattern's card. */
function missRow({key,n}){const i=key.indexOf(':'),k=key.slice(0,i),id=key.slice(i+1);let p=k==='p'?D.byId[id]:null,name=id,sub=({h:'Same reading',k:'Look-alike kanji',a:'Word formation',kg:'Keigo',sp:'Spoken form',eq:'Formality ladder',e:'Error hunt',g:'Twin duel',st:'★ Order'})[k]||'';
  if(k==='st'){const it=D.star.find(x=>x.item_id===id);p=it&&D.res(it.key_pattern_id||'')||null}
  if(k==='e'){const e=D.errors.find(x=>x.item_id===id);if(e)name=e.wrong_sentence}
  if(k==='g'){const g=D.groups.find(x=>x.gid===id);if(g)name=g.ids.map(x=>(D.res(x)||{pattern:x}).pattern).join(' / ')}
  if(k==='kg')name=id.replace(/(sonkeigo|kenjougo)$/,'');
  const x=n>1?`<span class="ct">${n} times</span>`:'';
  return p?`<li><button class="mrow" data-open="${esc(p.id)}"><span class="pj jp">${esc(p.pattern)}</span><span class="pm">${esc(p.meaning)}</span>${x}</button></li>`
    :`<li><div class="mrow"><span class="pj jp">${esc(name)}</span><span class="pm">${esc(sub)}</span>${x}</div></li>`}
let LAST='mix';
function viewToday(){Q=null;RECAP=false;const now=Date.now(),g=dojoToday(S,dojoPlan(),now),d=S.day.d===today()?S.day:{},n=d.n||0,c=d.c||0,ms=missedToday(S,today()),st=dojoStreak(S,now),met=g.target>0&&g.done>=g.target;
  const claim=met?'Done for today':g.target===0?'Rest day':g.done?`${g.target-g.done} to go today`:`${g.target} questions today`;
  const more=ms.slice(6),next=nextStudyStep(met,dojoPlan(),now);
  main.innerHTML=`<div class="recap ${met?'met':''}"><div class="vh"><h1>${claim}</h1><p>${g.target>0?`${g.done} of ${g.target} questions answered.`:`${g.done} answered. No target today.`}${met&&g.done>g.target?' Extra answers count.':''}</p></div>
   <div class="rail" aria-hidden="true"><i style="width:${g.target?Math.min(100,100*g.done/g.target):100}%"></i></div>
   ${tiles([['Right',c],['Missed',n-c],['Accuracy',n?Math.round(100*c/n)+'%':'–'],['Streak',`${st} day${st===1?'':'s'}`]])}
   ${next?`<div class="acts big"><a class="btn pri" href="${next.href}">${next.label}</a></div>`:''}<div class="acts big">${met&&ms.length?`<a class="btn ${next?'':'pri'}" href="#/d/again">Drill these now</a>`:''}<a class="btn ${next||(met&&ms.length)?'':'pri'}" href="#/d/${LAST}">${n?'Keep going':'Start'}</a>${!met&&ms.length?'<a class="btn" href="#/d/again">Drill today\'s misses</a>':''}</div>
   ${ms.length?`<h2>Missed today</h2><ul class="mlist">${ms.slice(0,6).map(missRow).join('')}</ul>${more.length?`<details class="more"><summary>${more.length} more</summary><ul class="mlist">${more.map(missRow).join('')}</ul></details>`:''}`:n-c>0?'':n?'<p class="rule">Nothing missed today.</p>':''}
   <div class="acts"><a class="btn quiet" href="${ECO_APPS.nexo.base}">← Back to Nexo</a><span class="grow"></span><a class="btn quiet" href="#/d/stats">Stats</a></div></div>`}

function viewStats(){Q=null;const now=Date.now(),ps=D.patterns.filter(p=>inCap(p.level)),cm=clusterMastery(S,ps),seen=cm.filter(x=>x.mastered+x.learning>0),acc=accuracy30(S,now),st=dojoStreak(S,now);
  const md=Object.entries(S.miss).sort((a,b)=>b[1]-a[1]),mt=md.reduce((a,x)=>a+x[1],0),lv=byLevel(S,D.patterns),kd=byKind(S).sort((a,b)=>a.right/a.seen-b.right/b.seen);
  const dg=Object.entries(S.items).filter(([k,v])=>v.d>1&&k.startsWith('p:')&&D.byId[k.slice(2)]).sort((a,b)=>b[1].d-a[1].d).slice(0,8),wk=weakSpots(S,5).filter(w=>D.byId[w.id]);
  const pct=x=>({label:x.label,value:x.right/x.seen,text:`${Math.round(100*x.right/x.seen)}%`,note:`${x.seen}`});
  main.innerHTML=head('stats')+tiles([['Last 7 days',dojoWeek(S,now)],['Streak',`${st} day${st===1?'':'s'}`],['Accuracy',acc===null?'–':Math.round(acc*100)+'%'],['Mastered',cm.reduce((a,x)=>a+x.mastered,0)]])+`<div class="grid2">
   <section class="panel"><h2>Answer days</h2>${heatmap(heatWeeks(S,now,targetNow()||45))}</section>
   <section class="panel"><h2>Weakest patterns</h2>${wk.length?`<ul class="mlist">${wk.map(w=>`<li><button class="mrow" data-open="${esc(w.id)}"><span class="pj jp">${esc(D.byId[w.id].pattern)}</span><span class="pm">${esc(D.byId[w.id].meaning)}</span><span class="ct">${w.wrong} of ${w.seen} missed</span></button></li>`).join('')}</ul><div class="acts"><a class="btn pri" href="#/d/weak">Drill weak spots</a></div>`:'<p class="mute">None. A pattern shows here after two misses.</p>'}</section>
   <section class="panel"><h2>Accuracy by drill</h2>${kd.length?bars(kd.map(pct),'answers'):'<p class="mute">No answers yet.</p>'}</section>
   <section class="panel"><h2>Grammar accuracy by level</h2>${lv.length?bars(lv.map(pct),'answers'):'<p class="mute">No answers yet.</p>'}</section>
   <section class="panel"><h2>Mastery by meaning, ${S.prefs.only?`N${S.prefs.cap}`:`up to N${S.prefs.cap}`}</h2>${seen.length?masteryRows(seen):'<p class="mute">No patterns answered yet.</p>'}</section>
   <section class="panel"><h2>Where mistakes come from</h2>${md.length?bars(md.map(([d,n])=>({label:DIMS[d]||d,value:n/mt,text:String(n),note:''})),''):'<p class="mute">No mistakes recorded.</p>'}
    ${dg.length?`<h3>Sure but wrong</h3><p class="mute small">Missed at least twice without marking a guess.</p><div class="chips">${dg.map(([k,v])=>`<button class="chip jp" data-open="${esc(k.slice(2))}">${esc(D.byId[k.slice(2)].pattern)} · ${v.d}</button>`).join('')}</div>`:''}</section></div>`;
  const hm=$('.heat'),ro=$('#heatout');if(hm){const show=e=>{const t=e.target.closest('[data-t]');if(!t)return;hm.querySelectorAll('.at').forEach(x=>x.classList.remove('at'));t.classList.add('at');ro.textContent=t.dataset.t};
    hm.addEventListener('pointerover',show);hm.addEventListener('click',show)}}

function viewPanic(){Q=null;const wk=weakP().slice(0,30);const gm=D.groups.filter(g=>{const it=S.items['g:'+g.gid];return it&&it.w>0});
  const gr=(gm.length?gm:D.groups.slice(0,12)).filter((g,i,a)=>a.findIndex(x=>x.rule===g.rule)===i);
  const logi=D.exam.filter(r=>/timing|pass/i.test(r.question_type_en||''));
  main.innerHTML=head('panic')+`<div class="acts noprint" style="margin-bottom:12px"><button class="btn pri" id="pcopy">Copy as text</button><button class="btn" id="pprint">Print</button><span class="mute" id="pmsg"></span></div>
   <div class="card" id="sheet">
   <h3>Patterns to watch${wk.length?'':' (play some rounds and this fills with your misses)'}</h3>
   ${wk.length?`<table class="stack"><thead><tr><th>Pattern</th><th>Connects</th><th>Meaning</th><th>Watch out</th></tr></thead><tbody>${wk.map(p=>`<tr><td class="jp"><b>${esc(p.pattern)}</b></td><td>${esc(p.conn.join(', '))}</td><td>${esc(p.meaning)}</td><td>${esc(p.trap||p.nuance)}</td></tr>`).join('')}</tbody></table>`:''}
   <h3>${gm.length?'Rules you broke':'High-yield group rules'}</h3><ul>${gr.map(g=>`<li><b class="jp">${esc(g.ids.map(x=>(D.res(x)||{pattern:x}).pattern).join(' / '))}</b>: ${esc(g.rule)}</li>`).join('')}</ul>
   <h3>Elimination shortcuts</h3><ul>${D.heur.slice(0,14).map(h=>`<li><b>${esc(h.trigger_in_sentence)}</b> → drop ${esc(h.eliminate_ids)}</li>`).join('')}</ul>
   ${logi.length?`<h3>Logistics</h3><ul>${logi.map(r=>`<li>${esc([r.question_type_en,r.section,r.question_type_jp,r.num_questions,r.what_it_tests,r.top_strategy].filter(Boolean).join(' · '))}</li>`).join('')}</ul>`:''}
   </div>`;
  $('#pcopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#sheet').innerText);$('#pmsg').textContent='Copied.'}catch(e){$('#pmsg').textContent='Copy blocked here. Select the text and copy it manually.'}};
  $('#pprint').onclick=()=>{try{window.print()}catch(e){$('#pmsg').textContent='Printing is blocked here.'}}}

function viewData(){Q=null;const custom=!!loadCustomDataset();
  main.innerHTML=head('data')+`<div class="grid2"><div class="panel"><h3>Loaded ${custom?'(your file)':'(built in)'}</h3>${D?`<table><tbody>${Object.entries(D.counts).map(([k,v])=>`<tr><td>${esc(k)}</td><td style="text-align:right">${esc(v)}</td></tr>`).join('')}</tbody></table>`:'<p>No dataset loaded yet.</p>'}
   ${custom?'<div class="acts"><button class="btn" id="builtin">Use built-in dataset</button></div>':''}</div>
   <div class="panel"><h3>Load a dataset</h3><label class="drop" id="drop">Drop a dataset <b>.md</b> file here, or tap to choose<br><input type="file" id="file" accept=".md,.txt,text/*" style="margin-top:10px"></label><p class="mute" id="dmsg"></p>
   <h3 style="margin-top:18px">Progress</h3><p class="mute">${Object.keys(S.items).length} items tracked. ${SYNC[dojoSyncStatus()]}</p><button class="btn" id="reset">Reset progress</button></div>
   <div class="panel"><h3>Import progress</h3><p class="mute">Merges progress from another copy of the Dojo (its JSON). Nothing already here is lowered.</p>
   <label class="drop">Choose a progress <b>.json</b> file<br><input type="file" id="pfile" accept=".json,application/json,text/*" style="margin-top:10px"></label>
   <textarea id="ptext" rows="3" placeholder="or paste the JSON here"></textarea>
   <div class="acts"><button class="btn pri" id="pimp">Import</button></div><p id="pmsg" aria-live="polite"></p></div></div>${CREDITS}`;
  const imp=t=>{const inc=parseProgress(t),m=$('#pmsg');if(!inc){m.textContent='That is not Dojo progress. Expected JSON with an "items" object, or a document with "state".';return}
    const b=countProgress(S),f=countProgress(inc);S=mergeStates(S,inc);save();hdr();const a=countProgress(S);
    viewData();$('#pmsg').innerHTML=`Imported. Before: <b>${b.items}</b> items, ${b.answers} answers. File: <b>${f.items}</b> items, ${f.answers} answers. Now: <b>${a.items}</b> items, ${a.answers} answers.`};
  $('#pfile').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(imp)};
  $('#pimp').onclick=()=>{const t=$('#ptext').value.trim();if(t)imp(t);else $('#pmsg').textContent='Paste the JSON or choose a file first.'};
  const load=t=>{const d=build(t);if(!d.patterns.length){$('#dmsg').textContent='No grammar rows found in that file. Is it the right one?';return}
    D=d;if(!saveCustomDataset(t))$('#dmsg').textContent='Loaded for this visit only (storage full or blocked).';hdr();viewData()};
  $('#file').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(load)};
  const dr=$('#drop');dr.ondragover=e=>{e.preventDefault();dr.classList.add('hot')};dr.ondragleave=()=>dr.classList.remove('hot');dr.ondrop=e=>{e.preventDefault();dr.classList.remove('hot');const f=e.dataTransfer.files[0];if(f)f.text().then(load)};
  const bi=$('#builtin');if(bi)bi.onclick=()=>{clearCustomDataset();D=embedded?build(embedded):null;hdr();viewData()};
  let arm=false;$('#reset').onclick=e=>{if(!arm){arm=true;e.target.textContent='Tap again to erase all progress';return}S.items={};S.miss={};S.clusters={};S.day={};S.hist={};S.right={};delete S.la;S.r=Date.now();save();hdr();viewData()}}

/* ---------- routing & events ---------- */
const RUN={mix:viewMix,duel:()=>drill('duel',genDuel),sieve:()=>drill('sieve',genSieve),connect:()=>drill('connect',genConnect),errors:()=>drill('errors',genError),
  weak:viewWeak,again:viewAgain,star:()=>viewStar(),sort:()=>viewSort(),ladder:()=>viewLadder(),exam:viewExam,vocab:viewVocab,map:viewMap,diff:viewDiff,rules:viewRules,tables:viewTables,today:viewToday,stats:viewStats,panic:viewPanic,data:viewData};
/* What is around the view: the drill's name, the filter where it applies, the account line. */
function chrome(){const d=DRILLS.includes(CUR);$('#vname').textContent=VIEWS[CUR];$('#fbtn').hidden=!d&&CUR!=='map';$('#tslot').hidden=!d&&CUR!=='today'&&CUR!=='data';
  root.dataset.view=d?'drill':CUR;$$('#views a').forEach(a=>a.dataset.r===CUR?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(d&&CUR!=='again')LAST=CUR;hdr()}
function route(){commitPending();clearInterval(TM);Q=null;KEY=null;NEXT=null;MIXING=false;EX=null;closeOv();if(!pinned&&!isDojoHash(location.hash))return;let r=pinned||dojoView(location.hash);if(r==='radar')r='stats';if(!RUN[r])r=D?'mix':'data';if(!D&&r!=='data')r='data';
  CUR=r;chrome();RUN[r]();window.scrollTo(0,0);const id=pinned?null:dojoArg(location.hash);if(r==='map'&&id&&D.byId[id]){history.replaceState(null,'',location.pathname+location.search+'#/d/map');openP(id)}}
window.addEventListener('hashchange',route,{signal:abortSig});
/* Leaving the app with an answer on screen keeps it, as it always did. */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')commitPending()},{signal:abortSig});
window.addEventListener('pagehide',commitPending,{signal:abortSig});
root.addEventListener('click',e=>{const t=e.target;
  const a=t.closest('.opt[data-a]');if(a&&Q&&!done){answer(+a.dataset.a);return}
  if(t.closest('#nxt')&&NEXT&&Q){goNext();return}
  if(t.closest('#undo')){undo();return}
  if(t.closest('#vbtn')){openD('#views');return}
  if(t.closest('#fbtn')||t.closest('[data-filter]')){openFilter();return}
  if(t.closest('dialog a')){closeOv();return}
  const cu=t.closest('[data-cluster]');if(cu){Object.assign(MF,{c:cu.dataset.cluster,f:'',pl:'',m:'',n:''});mapQ='';goView('map');return}
  const o=t.closest('[data-open]');if(o){openP(o.dataset.open);return}
  const s=t.closest('[data-say]');if(s){say(s.dataset.say);return}
  const c=t.closest('[data-cmp]');if(c){const id=c.dataset.cmp;if(!S.diff.includes(id)){S.diff.push(id);if(S.diff.length>4)S.diff.shift();save()}openP(id);tray();if(main.onclickDiff&&location.hash==='#/d/diff')main.onclickDiff();return}
  const ad=t.closest('[data-add]');if(ad){const id=ad.dataset.add;if(!S.diff.includes(id)){S.diff.push(id);if(S.diff.length>4)S.diff.shift();save()}main.onclickDiff&&main.onclickDiff();return}
  const rm=t.closest('[data-rm]');if(rm){S.diff=S.diff.filter(x=>x!==rm.dataset.rm);save();tray();main.onclickDiff&&location.hash==='#/d/diff'&&main.onclickDiff();return}
  if(t.matches('dialog')||t.closest('[data-close]'))t.closest('dialog').close()},{signal:abortSig});
document.addEventListener('keydown',e=>{if(!root.isConnected)return;if(e.target.closest&&e.target.closest('input[type=search],input[type=text],select,textarea'))return;
  if($('dialog[open]'))return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(Q&&$('#card')){
    if(!done&&/^[1-9]$/.test(e.key)){const i=+e.key-1;if(i<Q.opts.length){answer(i);e.preventDefault()}return}
    if(done&&(e.key===' '||e.key==='Enter')){e.preventDefault();goNext();return}
    if(done&&PEND&&(e.key==='u'||e.key==='U')){e.preventDefault();undo();return}
    if(e.key==='g'||e.key==='G'){const g=$('#gbox');if(g&&!done)g.checked=!g.checked;return}
    if(e.key==='r'||e.key==='R'){if(Q.speak)say(Q.speak);return}
    if((e.key==='c'||e.key==='C')&&Q.more){Q.more();return}}
  if(KEY)KEY(e)},{signal:abortSig});

/* ---------- sheets ---------- */
const openD=id=>{const d=$(id);if(!d.open)d.showModal();d.scrollTop=0};
let fkey='';
const fstate=()=>JSON.stringify([S.prefs,MF]);
function openFilter(){fkey=fstate();drawFilter();openD('#filter')}
const fchip=(on,attr,label)=>`<button class="chip" aria-pressed="${!!on}" ${attr}>${esc(label)}</button>`;
function drawFilter(){const p=S.prefs,y=$('#filter .body'),top=$('#filter').scrollTop;
  y.innerHTML=`<h2>Filter</h2><h3>Level</h3><div class="chips">${[5,4,3,2,1].map(l=>fchip(p.cap===l,`data-cap="${l}"`,'N'+l)).join('')}</div>
   <div class="chips">${fchip(!p.only,'data-only="0"',`Up to N${p.cap}`)}${fchip(p.only,'data-only="1"',`N${p.cap} only`)}</div>
   <h3>Patterns</h3><div class="chips">${fchip(!p.miss,'data-miss="0"','All')}${fchip(p.miss,'data-miss="1"','Misses only')}</div>
   ${CUR==='map'?FM().map(([k,t,o])=>`<h3>${t}</h3><div class="chips">${fchip(!MF[k],`data-mf="${k}" data-v=""`,'Any')}${o.map(([v,l])=>fchip(MF[k]===v,`data-mf="${k}" data-v="${esc(v)}"`,l)).join('')}</div>`).join(''):''}
   <div class="acts sfoot"><span class="mute" id="poolinfo" role="status"></span><span class="grow"></span>${CUR==='map'&&Object.values(MF).some(Boolean)?'<button class="btn" data-mfclear>Clear</button>':''}<button class="btn pri" data-close>Done</button></div>`;
  $('#filter').scrollTop=top;hdr()}
$('#filter').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,p={...S.prefs};
  if(d.cap)p.cap=+d.cap;else if(d.only)p.only=d.only==='1';else if(d.miss)p.miss=d.miss==='1';else if(d.mf)MF[d.mf]=d.v;else if('mfclear' in d)Object.keys(MF).forEach(k=>MF[k]='');else return;
  S.prefs=p;if(!d.mf)save();const at=[...b.parentElement.children].indexOf(b),grp=$$('#filter .chips').indexOf(b.parentElement);drawFilter();$$('#filter .chips')[grp]?.children[at]?.focus({preventScroll:true})},{signal:abortSig});
/* One new question after the sheet closes, not one per tap in it. */
$('#filter').addEventListener('close',()=>{if(fkey&&fkey!==fstate()){hdr();const o=CUR;if(o)rerun()}fkey=''},{signal:abortSig});
function rerun(){commitPending();clearInterval(TM);Q=null;KEY=null;NEXT=null;MIXING=false;EX=null;RUN[CUR]()}
$('#views .body').innerHTML=viewSheet(VIEWS);
/* A sheet follows a downward drag on its handle and closes past a third of its height. */
$$('dialog .eco-sheet__grab').forEach(g=>{const d=g.closest('dialog');let y0=null;
  g.addEventListener('pointerdown',e=>{y0=e.clientY;g.setPointerCapture(e.pointerId);d.style.transition='none'},{signal:abortSig});
  g.addEventListener('pointermove',e=>{if(y0!==null)d.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`},{signal:abortSig});
  const up=e=>{if(y0===null)return;const far=e.clientY-y0>d.offsetHeight*.3;y0=null;d.style.transition='';d.style.transform='';if(far)d.close()};
  g.addEventListener('pointerup',up,{signal:abortSig});g.addEventListener('pointercancel',up,{signal:abortSig})});
const mo=new MutationObserver(()=>{for(const c of root.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}});
mo.observe(root,{childList:true,subtree:true});
let embedded=builtIn;
const txt=loadCustomDataset();
try{D=(txt||embedded)?build(txt||embedded):null;if(D&&!D.patterns.length)D=null}catch(e){D=null;console.error(e)}
setDojoLabels(id=>{const p=D&&D.byId[id];return p&&{pattern:p.pattern,meaning:p.meaning}});
route();
return()=>{commitPending();ac.abort();mo.disconnect();clearInterval(TM);speechSynthesis?.cancel?.();root.innerHTML=''};
}
