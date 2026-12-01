/* FXTEM Lucky Wheel — client only. Deploy the authenticated callable in the same Firebase project.
 * us-central1 / luckWheel
 * {action:'status'}                  -> {remaining: integer from 0 to 3}
 * {action:'spin', requestId:string}  -> {prize: 10|20|80|60|40|7, remaining: integer from 0 to 3}
 * Server requirements: derive identity from request.auth.uid; grant at most one spin
 * for each of the following distinct milestones: approved deposit, 1 verified referral,
 * and 5 verified referrals. Verify these against server-owned records. Choose the prize,
 * deduct the spin, and record the payout and retry result in one transaction; replay the
 * same response for the same uid/requestId. Do not accept client-supplied amounts or counts.
 */
(function(){
'use strict';
var account=document.getElementById('accountOverlay');
if(!account||!account.fxWheelContext||account.fxOpenWheel)return;
var ctx=account.fxWheelContext, prizes=[10,20,80,60,40,7];
var wording={
 ar:{title:'عجلة الحظ',back:'رجوع',subtitle:'ست جوائز على العجلة',spin:'دوّر العجلة',retry:'أعد التحقق',instructions:'تعليمات المشاركة',copy:'نسخ التعليمات',copied:'تم نسخ التعليمات',copyFail:'تعذّر النسخ. يمكنك تحديد التعليمات ونسخها يدويًا.',rules:['محاولة واحدة بعد اعتماد الإيداع.','محاولة واحدة عند دعوة عضو واحد مؤهّل.','محاولة إضافية واحدة عند بلوغ إجمالي خمسة أعضاء مؤهّلين.'],checking:'جارٍ التحقق من المحاولات المتاحة…',none:'لا توجد محاولات متاحة حاليًا.',remaining:'المحاولات المتاحة: ',offline:'خدمة الجوائز غير متاحة الآن. لم يُعتمد أي دوران من هذه الصفحة.',auth:'سجّل الدخول أولًا أو أعد التحقق بعد تحميل بيانات الحساب.',spinning:'العجلة تدور…',request:'جارٍ طلب الدوران…',uncertain:'تعذّر تأكيد النتيجة. أعد المحاولة لاسترجاع نتيجة الطلب نفسه.',win:'جائزتك: '},
 en:{title:'Lucky Wheel',back:'Back',subtitle:'Six prizes on the wheel',spin:'Spin the wheel',retry:'Check again',instructions:'How to enter',copy:'Copy instructions',copied:'Instructions copied',copyFail:'Copy failed. Select and copy the text manually.',rules:['One spin after an approved deposit.','One spin for inviting one eligible member.','One additional spin when you reach a total of five eligible members.'],checking:'Checking available spins…',none:'You have no spins available right now.',remaining:'Available spins: ',offline:'The prize service is unavailable. No spin has been confirmed by this page.',auth:'Sign in first, or check again after your account loads.',spinning:'Spinning…',request:'Requesting a spin…',uncertain:'Could not confirm the result. Retry to recover the same request.',win:'Your prize: '}
};
var css=`
#fxLuckWheel[hidden],#fxLuckWheel button[hidden]{display:none!important}
#fxLuckWheel{--lw-bg:#f5f3ff;--lw-surface:#fff;--lw-ink:#241b46;--lw-muted:#5d5777;--lw-edge:#e7defb;position:fixed;inset:0;max-width:480px;margin:0 auto;overflow:auto;overscroll-behavior:contain;z-index:10020;background:var(--lw-bg);color:var(--lw-ink);font-family:'Noto Sans Arabic',Tahoma,Arial,sans-serif}
html.fx-dark #fxLuckWheel{--lw-bg:#20212c;--lw-surface:#2a2b39;--lw-ink:#f7f1ff;--lw-muted:#d0c6e9;--lw-edge:#424055}
#fxLuckWheel .lw-top{position:sticky;top:0;z-index:3;padding:12px 14px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;background:linear-gradient(130deg,#6c56c5,#8b7fe8);box-shadow:0 3px 12px #281b6340;color:white}
#fxLuckWheel .lw-top h2{margin:0;text-align:center;font-size:17px;color:white}
#fxLuckWheel button{font:inherit;cursor:pointer}
#fxLuckWheel button:focus-visible{outline:3px solid #c39339;outline-offset:3px}
#fxLuckWheel .lw-back{justify-self:start;border:0;border-radius:10px;background:#ffffff25;color:white;padding:8px;line-height:1.2;font-weight:700;white-space:nowrap}
#fxLuckWheel .lw-main{padding:15px 16px max(24px,env(safe-area-inset-bottom));text-align:center}
#fxLuckWheel .lw-sub{font-size:14px;color:var(--lw-muted);margin:8px auto 16px}
#fxLuckWheel .lw-stage{direction:ltr;isolation:isolate;position:relative;margin:8px auto 30px;width:min(92%,330px);aspect-ratio:1}
#fxLuckWheel .lw-base{position:absolute;inset:0;border-radius:50%;background:#442c88;box-shadow:0 8px 0 #442c88,0 12px 0 #332264,0 20px 22px #25134766}
#fxLuckWheel .lw-rotor{position:absolute;inset:0;border:8px solid #b7a3ff;border-radius:50%;box-shadow:inset 0 0 0 3px #f3eaff, inset 0 0 16px 9px #2e1b6b66,0 -2px 1px #f6edff;transition:transform 3.2s cubic-bezier(.12,.66,.09,1)}
#fxLuckWheel .lw-dial{position:absolute;inset:4px;border-radius:50%;overflow:hidden;background:radial-gradient(circle,#f6dff688 1%,transparent 51%,#3019614d 99%),conic-gradient(from -30deg,#6050bc 0deg 60deg,#dcd1ff 60deg 120deg,#7a63d3 120deg 180deg,#cbb9ff 180deg 240deg,#5038a7 240deg 300deg,#e4d8ff 300deg 360deg)}
#fxLuckWheel .lw-amount{position:absolute;transform:translate(-50%,-50%);color:#fff;font:800 clamp(15px,5vw,23px)/1 Arial,sans-serif;text-shadow:0 2px 3px #2a125b99}
#fxLuckWheel .lw-amount:nth-child(even){color:#241348;text-shadow:none}
#fxLuckWheel .lw-center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:22%;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;color:#6241ab;font-size:clamp(18px,7vw,32px);background:radial-gradient(circle at 36% 28%,white,#e1d5ff 64%,#a486ee);border:3px solid #efe3ff;box-shadow:0 4px 10px #28165d99}
#fxLuckWheel .lw-pointer{position:absolute;z-index:2;left:50%;top:-10px;transform:translateX(-50%);width:33px;height:38px;filter:drop-shadow(0 3px 3px #30184e85);pointer-events:none}
#fxLuckWheel .lw-spin{border:0;color:white;background:linear-gradient(115deg,#6247bd,#7a63d2);font-weight:800;border-radius:13px;padding:12px 24px;min-width:70%;box-shadow:0 5px 0 #443086,0 8px 16px #30176535}
#fxLuckWheel .lw-spin:disabled{opacity:.55;cursor:default;box-shadow:none}
#fxLuckWheel .lw-msg{min-height:22px;margin:15px 0 7px;color:var(--lw-muted);font-size:13px;line-height:1.6}
#fxLuckWheel .lw-win{font-size:20px;font-weight:800;color:var(--lw-ink)}
#fxLuckWheel .lw-rules{text-align:start;margin-top:18px;background:var(--lw-surface);border:1px solid var(--lw-edge);border-radius:16px;padding:15px;box-shadow:0 4px 18px #2b205217}
#fxLuckWheel .lw-rules h3{margin:0;font-size:16px}
#fxLuckWheel .lw-rules ol{margin:8px 0 12px;padding-inline-start:23px;font-size:13px;line-height:1.9;color:var(--lw-muted)}
#fxLuckWheel .lw-aux{border:1px solid var(--lw-edge);border-radius:9px;background:var(--lw-bg);color:var(--lw-ink);font-weight:700;padding:7px 12px}
#fxLuckWheel .lw-copy-msg:not(:empty){margin:8px 0 0;color:var(--lw-muted);font-size:12px}
@media(prefers-reduced-motion:reduce){#fxLuckWheel .lw-rotor{transition:none}}
`;
var layer=document.createElement('section');layer.id='fxLuckWheel';layer.hidden=true;layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-labelledby','fxLwTitle');
layer.innerHTML=`<style>${css}</style><header class="lw-top"><button type="button" class="lw-back"></button><h2 id="fxLwTitle"></h2></header><div class="lw-main"><p class="lw-sub"></p><div class="lw-stage" aria-hidden="true"><div class="lw-base"></div><div class="lw-rotor"><div class="lw-dial"></div></div><div class="lw-center">✦</div><svg class="lw-pointer" viewBox="0 0 33 38"><path d="M2 2h29l-14.5 34z" fill="#ffcb66" stroke="#ffedbd" stroke-width="2.5" stroke-linejoin="round"/></svg></div><button type="button" class="lw-spin" disabled></button><p class="lw-msg" role="status" aria-live="polite"></p><p class="lw-win" role="status" aria-live="polite"></p><button type="button" class="lw-retry lw-aux" hidden></button><section class="lw-rules"><h3></h3><ol></ol><button type="button" class="lw-copy lw-aux"></button><p class="lw-copy-msg" role="status"></p></section></div>`;
document.body.appendChild(layer);
var find=function(s){return layer.querySelector(s);}, back=find('.lw-back'), spin=find('.lw-spin'), msg=find('.lw-msg'), win=find('.lw-win'), dial=find('.lw-dial'), rotor=find('.lw-rotor'), retry=find('.lw-retry'), copy=find('.lw-copy'), copyMsg=find('.lw-copy-msg');
prizes.forEach(function(amount,i){var el=document.createElement('span'),rad=i*Math.PI/3;
  el.className='lw-amount';el.textContent='$'+amount;el.style.left=(50+32*Math.sin(rad))+'%';el.style.top=(50-32*Math.cos(rad))+'%';dial.appendChild(el);
});
var turn=0,left=0,state='checking',lastWin=null,busy=false,destroyed=false,view=0,timer,pending='',pendingUid='',lastUid='';
function language(){return account.lang==='en'?'en':'ar';}
function words(){return wording[language()];}
function drawStatus(){
  var t=words();msg.textContent=state==='remaining'?t.remaining+left:(t[state]||'');
  win.textContent=lastWin==null?'':t.win+'$'+lastWin;
  retry.hidden=busy||!['offline','auth'].includes(state);
  spin.disabled=busy||(!(left>0)&&state!=='uncertain');
  spin.textContent=state==='uncertain'?t.retry:t.spin;
  layer.setAttribute('aria-busy',String(busy));
}
function translate(){
  var lang=language(), t=words();layer.lang=lang;layer.dir=lang==='ar'?'rtl':'ltr';
  back.textContent=(lang==='ar'?'→ ':'← ')+t.back;find('#fxLwTitle').textContent=t.title;
  find('.lw-sub').textContent=t.subtitle+' · '+prizes.map(function(n){return '$'+n;}).join(' • ');find('.lw-sub').dir='auto';
  retry.textContent=t.retry;copy.textContent=t.copy;find('.lw-rules h3').textContent=t.instructions;
  var list=find('.lw-rules ol');list.replaceChildren();t.rules.forEach(function(s){var li=document.createElement('li');li.textContent=s;list.appendChild(li);});drawStatus();
}
function waitProfile(){return new Promise(function(resolve){var attempts=0;function check(){var p=ctx.getProfile();if(p||destroyed||layer.hidden||attempts++>=20)resolve(p);else setTimeout(check,125);}check();});}
async function call(p,data){
  var sdk=await import('https://www.gstatic.com/firebasejs/12.18.0/firebase-functions.js');
  if(destroyed||ctx.getProfile()!==p)throw new Error('session-changed');
  var fn=sdk.httpsCallable(sdk.getFunctions(p.app,'us-central1'),'luckWheel',{timeout:12000});
  return (await fn(data)).data;
}
function validRemaining(n){return Number.isInteger(n)&&n>=0&&n<=3;}
function pendingKey(uid){return 'fxtem_lw_pending_'+uid;}
function keepPending(uid,id){pending=id;pendingUid=uid;try{if(id)sessionStorage.setItem(pendingKey(uid),id);else sessionStorage.removeItem(pendingKey(uid));}catch(e){}}
function getPending(uid){if(pending&&pendingUid===uid)return pending;try{return sessionStorage.getItem(pendingKey(uid))||'';}catch(e){return '';}}
function valid(token,p){return !destroyed&&!layer.hidden&&token===view&&(!p||ctx.getProfile()===p);}
async function check(){
  var token=view,p=null;left=0;busy=true;state='checking';drawStatus();
  try{
    p=await waitProfile();if(!valid(token,p))return;
    if(!p){state='auth';return;}
    if(lastUid!==p.user.uid){lastWin=null;lastUid=p.user.uid;}
    if(getPending(p.user.uid)){state='uncertain';return;}
    var r=await call(p,{action:'status'});if(!valid(token,p))return;
    if(!r||!validRemaining(r.remaining))throw new Error('bad response');
    left=r.remaining;state=left?'remaining':'none';
  }catch(e){if(valid(token))state=ctx.getProfile()===p?'offline':'auth';}
  finally{if(valid(token)){busy=false;drawStatus();}}
}
function close(focus){
  ++view;layer.hidden=true;clearTimeout(timer);account.inert=false;
  if(focus&&account.isConnected){var b=account.querySelector('#acWheel');if(b)b.focus({preventScroll:true});}
}
back.addEventListener('click',function(){close(true);});
layer.addEventListener('keydown',function(e){
  if(e.key==='Escape'){e.preventDefault();close(true);return;}
  if(e.key!=='Tab')return;
  var buttons=Array.from(layer.querySelectorAll('button:not(:disabled):not([hidden])'));
  var first=buttons[0],last=buttons[buttons.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
retry.addEventListener('click',check);
copy.addEventListener('click',async function(){var t=words();try{await ctx.copy(t.instructions+'\n'+t.rules.map(function(s,i){return (i+1)+'. '+s;}).join('\n'));copyMsg.textContent=t.copied;}catch(e){copyMsg.textContent=t.copyFail;}});
spin.addEventListener('click',async function(){
  if(busy||(!(left>0)&&state!=='uncertain'))return;
  var p=ctx.getProfile(),token=view;
  if(!p){state='auth';left=0;drawStatus();return;}
  var uid=p.user.uid, requestId=getPending(uid);
  if(lastUid!==uid){check();return;}
  if(!requestId){requestId=crypto.randomUUID();keepPending(uid,requestId);}
  busy=true;state='request';lastWin=null;drawStatus();
  try{
    var r=await call(p,{action:'spin',requestId:requestId});
    if(!r||!validRemaining(r.remaining)||prizes.indexOf(r.prize)<0)throw new Error('Invalid result');
    if(!valid(token,p))return;
    var wanted=(360-60*prizes.indexOf(r.prize))%360;
    turn+=1800+((wanted-turn%360+360)%360);rotor.style.transform='rotate('+turn+'deg)';state='spinning';drawStatus();
    var finish=function(){if(!valid(token,p))return;keepPending(uid,'');lastWin=r.prize;left=r.remaining;state=left?'remaining':'none';busy=false;drawStatus();};
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else timer=setTimeout(finish,3250);
  }catch(e){
    if(!valid(token))return;
    if(e.code==='functions/failed-precondition'){keepPending(uid,'');check();return;}
    left=0;state=ctx.getProfile()===p?'uncertain':'auth';busy=false;drawStatus();
  }
});
account.addEventListener('fx:account-language',translate);
account.fxOpenWheel=function(){++view;layer.hidden=false;layer.scrollTop=0;account.inert=true;copyMsg.textContent='';lastWin=null;translate();back.focus({preventScroll:true});check();};
account.fxDestroyWheel=function(){destroyed=true;close(false);account.removeEventListener('fx:account-language',translate);layer.remove();};
})();
