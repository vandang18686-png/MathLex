(() => {
'use strict';
const Recognizer=window.SpeechRecognition || window.webkitSpeechRecognition;
const key='dang360-speaking-v1';
const mic='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/></svg>';
const panel=document.createElement('dialog');
panel.id='speaking';
panel.setAttribute('aria-labelledby','sp-title');
panel.innerHTML=`<header><strong id="sp-title">Luyện nói</strong><button aria-label="Đóng" id="sp-close">×</button></header>
<div class="sp-body"><div class="sp-target" lang="en"></div>
<div class="sp-controls"><select aria-label="Giọng mẫu"><option value="us">Anh–Mỹ</option><option value="uk">Anh–Anh</option></select><button id="sp-play">▶ Nghe mẫu</button></div>
<label id="sp-choice"><input type="checkbox" checked> Nhận dạng tiếng Anh</label>
<p id="sp-info"></p><button id="sp-record"></button>
<p role="status" id="sp-status"></p><audio controls hidden aria-label="Nghe lại giọng của bạn"></audio>
<section hidden><strong id="sp-score"></strong><p id="sp-mark" lang="en"></p><p id="sp-heard"></p><small>Xanh là từ khớp, gạch chân là từ chưa khớp. Đây là đối chiếu nội dung, không chấm âm vị hay trọng âm.</small></section>
<details><summary>Lịch sử trên thiết bị</summary><div id="sp-log"></div><button id="sp-clear">Xóa lịch sử</button></details></div>`;
document.body.append(panel);
const $=s=>panel.querySelector(s),rec=$('#sp-record'),demo=$('#sp-play'),accent=$('select'),choice=$('input'),status=$('#sp-status'),audio=$('audio');
const sample=new Audio();
let item,session,url,history=[];
try{const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a))history=a.slice(0,50)}catch{}
function logs(){
 const log=$('#sp-log');log.replaceChildren();
 if(!history.length)log.textContent='Chưa có lượt đối chiếu.';
 for(const row of history){
  const p=document.createElement('p');
  p.textContent=new Date(row.date).toLocaleDateString('vi-VN')+' · '+row.score+'% · '+row.text;
  log.append(p);
 }
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(history))}catch{status.textContent+=' Không lưu được lịch sử trên máy.'}
 logs();
}
$('#sp-clear').onclick=()=>{history=[];save()};
const small='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
function num(n){
 if(n<20)return small[n];
 if(n<100)return '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')[Math.floor(n/10)]+(n%10?' '+small[n%10]:'');
 if(n<1000)return num(Math.floor(n/100))+' hundred'+(n%100?' '+num(n%100):'');
 return String(n);
}
function tokens(s){
 return s.toLowerCase().replace(/[’']/g,'').replace(/\b([a-z]|\d+)\s*\^\s*2\b/g,'$1 squared')
 .replace(/(\d)\.(?=\d)/g,'$1 point ').replace(/([a-z0-9])-(?=\d)/g,'$1 minus ').replace(/\d+/g,x=>' '+num(+x)+' ')
 .replace(/[+−=×÷%²³π√]/g,x=>' '+({'+':'plus','−':'minus','=':'equals','×':'times','÷':'divided by','%':'percent','²':'squared','³':'cubed','π':'pi','√':'square root of'}[x])+' ')
 .replace(/(^|\s)-(?=\s|\d)/g,' minus ').replace(/[^a-z0-9]+/g,' ').trim()
 .replace(/\b(is equal to|equals|equal to)\b/g,'equals').replace(/\b(multiplied by|times)\b/g,'times')
 .replace(/\b(to the (power of two|second power)|squared)\b/g,'squared')
 .replace(/\b(divided by|over)\b/g,'over').split(/\s+/).filter(Boolean).slice(0,250);
}
function result(text){
 const a=tokens(item.text),b=tokens(text);
 if(!a.length||!b.length){status.textContent='Chưa nhận ra lời đọc. Hãy thử lại.';return}
 const d=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i+j));
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
 d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+Number(a[i-1]!==b[j-1]));
 const score=Math.round(100*(1-d[a.length][b.length]/Math.max(a.length,b.length)));
 const ok=new Set();
 for(let i=a.length,j=b.length;i&&j;){
  if(a[i-1]===b[j-1]){ok.add(--i);j--}
  else if(d[i][j]===1+d[i-1][j-1]){i--;j--}
  else if(d[i][j]===1+d[i-1][j])i--;else j--;
 }
 const mark=$('#sp-mark');mark.replaceChildren();
 a.forEach((word,i)=>{const el=document.createElement(ok.has(i)?'b':'u');el.textContent=word;mark.append(el,' ')});
 $('#sp-heard').textContent='Nhận dạng được: '+text;
 $('#sp-score').textContent='Độ khớp nội dung · '+score+'%';
 $('section').hidden=false;status.textContent=score===100?'Đã khớp với mẫu.':'Nghe lại và thử đọc lần nữa nhé.';
 history.unshift({date:Date.now(),text:item.text,score});history.length=Math.min(50,history.length);save();
}
function resetAudio(){
 audio.pause();audio.removeAttribute('src');audio.load();audio.hidden=true;
 if(url)URL.revokeObjectURL(url);url=null;
}
function pause(){sample.pause();demo.textContent='▶ Nghe mẫu'}
sample.onended=pause;audio.onplay=pause;
demo.onclick=async()=>{
 if(!sample.paused){pause();return}
 audio.pause();sample.src=item.path(accent.value);
 try{await sample.play();demo.textContent='Ⅱ Tạm dừng'}catch(e){if(e.name!=='AbortError')status.textContent='Chưa tải được giọng mẫu.'}
};
accent.onchange=pause;
function info(){
 $('#sp-info').textContent=(choice.checked?'Trình duyệt có thể gửi âm thanh đến dịch vụ nhận dạng. Máy lưu tối đa 50 kết quả, không lưu lời nhận dạng. ':'Chỉ thu để nghe lại. ')+'Bản ghi được bỏ khi thử lại hoặc đóng.';
}
choice.onchange=info;
function ui(busy){
 choice.disabled=accent.disabled=demo.disabled=busy;
 rec.classList.toggle('active',busy);
 rec.innerHTML=busy?'■ Dừng':mic+' '+(audio.hidden&&$('section').hidden?'Bắt đầu đọc':'Thử lại');
 rec.disabled=false;
}
function release(s){
 clearTimeout(s.timer);
 if(s.recorder?.state==='recording')s.recorder.stop();
 s.stream?.getTracks().forEach(t=>t.stop());
}
function cancel(){
 const s=session;session=null;
 if(s){release(s);clearTimeout(s.wait);s.asr?.abort()}
 pause();resetAudio();
}
function finish(s){
 if(session!==s)return;
 clearTimeout(s.wait);release(s);session=null;
 if(s.text)result(s.text);
 else status.textContent=s.message||(s.asr?'Chưa nhận được lời đọc. Thử nói gần micro hơn.':'Nhấn phát để nghe lại.');
 ui(false);
}
function stop(s){
 if(session!==s||s.stopped)return;
 s.stopped=true;release(s);
 if(!s.asr||s.ended)return finish(s);
 status.textContent='Đang đối chiếu…';rec.disabled=true;
 s.wait=setTimeout(()=>{finish(s);s.asr.abort()},4500);
 try{s.asr.stop()}catch{finish(s)}
}
rec.onclick=async()=>{
 if(session){stop(session);return}
 item.last=null;pause();resetAudio();$('section').hidden=true;ui(true);
 const s=session={text:''};status.textContent='Đang mở micro…';
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(session!==s){stream.getTracks().forEach(t=>t.stop());return}
  s.stream=stream;
  stream.getAudioTracks()[0].onended=()=>{if(session===s)stop(s)};
  if(window.MediaRecorder){
   try{
    const chunks=[],mr=s.recorder=new MediaRecorder(stream);
    mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    mr.onstop=()=>{
     if(!panel.open||item.last!==s||!chunks.length)return;
     url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));audio.src=url;audio.hidden=false;
     if(!session)ui(false);
    };
    mr.start();
   }catch{s.recorder=null}
  }
  item.last=s;
  status.textContent='Đang nghe · Nhấn Dừng khi đọc xong.';
  s.timer=setTimeout(()=>stop(s),30000);
  if(choice.checked&&Recognizer){
   const asr=s.asr=new Recognizer();
   asr.lang=accent.value==='uk'?'en-GB':'en-US';asr.continuous=false;asr.interimResults=false;
   asr.onresult=e=>{if(session===s)s.text=Array.from(e.results,r=>r[0].transcript).join(' ')};
   asr.onerror=e=>{
    if(session!==s)return;
    s.message=({'no-speech':'Chưa nghe rõ lời đọc.','network':'Dịch vụ nhận dạng không kết nối được.','not-allowed':'Trình duyệt chưa cho phép nhận dạng.'})[e.error]||'Không nhận dạng được lời đọc.';
    if(s.recorder&&!s.stopped&&e.error!=='no-speech'){s.ended=true;status.textContent=s.message+' Vẫn đang ghi để nghe lại. Nhấn Dừng.'}
    else finish(s);
   };
   asr.onend=()=>{if(!s.ended)finish(s)};
   asr.start();
  }else if(!s.recorder){s.message='Trình duyệt chưa hỗ trợ ghi âm.';finish(s)}
 }catch(e){
  if(session!==s)return;
  s.message=e.name==='NotAllowedError'?'Hãy cho phép dùng micro trong cài đặt trang rồi thử lại.':'Không mở được micro hoặc dịch vụ nhận dạng. Kiểm tra thiết bị rồi thử lại.';
  finish(s);
 }
};
function open(text,path,voice){
 window.dispatchEvent(new Event('practice-open'));
 item={text,path};accent.value=voice;$('.sp-target').textContent=text;
 $('section').hidden=true;$('details').open=false;
 if(!window.MediaRecorder&&!Recognizer)rec.disabled=true;
 $('#sp-choice').hidden=!Recognizer||!window.MediaRecorder;choice.checked=!!Recognizer&&choice.checked;
 info();ui(false);logs();
 status.textContent=Recognizer?'':'Trình duyệt này chỉ hỗ trợ tự nghe lại.';
 if(!Recognizer&&!window.MediaRecorder){rec.disabled=true;status.textContent='Trình duyệt chưa hỗ trợ thu âm.'}
 if(!navigator.mediaDevices?.getUserMedia){rec.disabled=true;status.textContent='Cần trình duyệt hỗ trợ micro và kết nối HTTPS hoặc localhost.'}
 panel.showModal();panel.scrollTop=0;
}
function close(){if(panel.open){cancel();item=null;panel.close()}}
panel.oncancel=e=>{e.preventDefault();close()};
$('#sp-close').onclick=close;
window.addEventListener('hashchange',close);
window.addEventListener('pagehide',close);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session)close()});
function button(text,path,voice){
 const b=document.createElement('button');b.type='button';b.className='sp-mic';b.innerHTML=mic;
 b.title='Luyện nói';b.setAttribute('aria-label','Luyện nói · '+text);
 b.onclick=()=>open(text,path,voice());return b;
}
window.speaking={button,open,mic};
})();
