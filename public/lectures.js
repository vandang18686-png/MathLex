(()=>{
const $=id=>document.getElementById(id),get=id=>$('ls-'+id);
const mode=$('lesson-mode'),tab=$('rehearse'),data=window.studioLessons;
const phases=['Đặt vấn đề','Quan sát','Khám phá','Thực hành','Giải thích','Vận dụng'];
const chapters=MATH_CURRICULUM.chapters.filter(c=>Number(c.grade)===10);
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let id=0,k=0,active;
const player=mathSound.player();
const voice=get('voice'),vi=get('vi'),reply=get('reply');
const file=(i,v)=>'lesson-audio/'+v+'/'+i+'.mp3';
function stop(){player.pause();if(active){active.textContent='▶ Nghe mẫu';active.setAttribute('aria-pressed','false')}active=null}
player.onended=stop;
function play(i,b){
 const same=b===active;stop();if(same)return;
 active=b;b.textContent='Ⅱ Dừng';b.setAttribute('aria-pressed','true');
 get('error').textContent='';player.src=file(i,voice.value);player.playbackRate=+get('speed').value;
 player.play(b).catch(e=>{if(b===active&&e.name!=='AbortError'){stop();get('error').textContent='Chưa tải được giọng mẫu. Hãy thử lại.'}});
}
function line(target,index,en,vn){
 const box=get(target),b=document.createElement('button');
 box.replaceChildren();const a=document.createElement('p'),t=document.createElement('p');
 a.lang='en';a.textContent=en;t.lang='vi';t.textContent=vn;t.hidden=!vi.checked;
 const row=document.createElement('div');row.className='ls-buttons';
 b.textContent='▶ Nghe mẫu';b.onclick=()=>play(index,b);
 const mic=speaking.button(en,v=>file(index,v),()=>voice.value);
 mic.append(' Luyện nói');
 row.append(b,mic);box.append(a,t,row);
}
function board(){get('svg').innerHTML=lessonBoard(id,k,reply.open)}
function warm(){if(!tab.hidden&&location.hash==='#classroom')mathSound.warm([0,1].map(i=>file(id*12+2*k+i,voice.value)))}
function step(n){
 stop();k=n;reply.open=false;
 get('error').textContent='';
 get('phase').textContent='Bước '+(k+1)+' / 6  ·  '+phases[k];
 [...get('steps').children].forEach((b,i)=>b.setAttribute('aria-current',i===k?'step':'false'));
 const [a,t,c,u]=data[id][k+1];line('teacher',id*12+k*2,a,t);line('pupil',id*12+k*2+1,c,u);
 get('back').disabled=!k;get('next').textContent=k===5?'Tập lại từ đầu ↺':'Bước tiếp →';
 board();warm();
}
function loadLesson(){
 id=+get('topic').value;
 const [,title,en,goal,words,given]=data[id][0];
 get('method').querySelector('p').textContent=data[id][0][6];get('title').textContent=title;get('name').textContent=en;
 get('goal').textContent='Mục tiêu · '+goal;get('given').textContent=given;
 get('words').textContent=words;
 const [note,task,solution]=data[id][7];
 get('note').textContent=note.slice(1);get('task').textContent=task;get('solution').textContent=solution;
 get('key').open=false;step(0);
}
function options(){
 const unit=get('unit').value;
 get('topic').replaceChildren();
 data.forEach((r,i)=>{if(!unit||unit===r[0][0])get('topic').add(new Option(String(i+1).padStart(2,'0')+' · '+r[0][1],i))});
 loadLesson();
}
chapters.forEach((c,i)=>get('unit').add(new Option(c.label,i+1)));
function move(i){step(i);if(get('steps').getBoundingClientRect().top<0)get('steps').scrollIntoView({block:'start'})}
phases.forEach((t,i)=>{
 const b=document.createElement('button');b.innerHTML=(i+1)+'<span> · '+t+'</span>';b.setAttribute('aria-label','Bước '+(i+1)+' '+t);b.onclick=()=>move(i);get('steps').append(b);
});
get('back').onclick=()=>move(k-1);get('next').onclick=()=>move((k+1)%6);
get('unit').onchange=options;get('topic').onchange=loadLesson;
vi.onchange=()=>tab.querySelectorAll('#ls-script [lang=vi]').forEach(p=>p.hidden=!vi.checked);
voice.onchange=()=>{stop();warm()};get('speed').onchange=()=>player.playbackRate=+get('speed').value;
reply.ontoggle=()=>{if(!reply.open&&get('pupil').contains(active))stop();board()};
function open(){
 window.dispatchEvent(new Event('practice-open'));
 for(const item of ['dialogue-mode','teach-mode'])$(item).setAttribute('aria-pressed','false');
 $('teaching').hidden=$('dialogues').hidden=true;tab.hidden=false;
 mode.setAttribute('aria-pressed','true');
 $('tc-kicker').textContent='TẬP GIẢNG　 /　 TOÁN 10';
 $('tc-intro').textContent='10 bài mẫu song ngữ · Nghe, tập giảng và xuất kịch bản.';
 warm();
}
function close(){tab.hidden=true;mode.setAttribute('aria-pressed','false');stop()}
mode.onclick=open;
for(const item of ['dialogue-mode','teach-mode'])$(item).addEventListener('click',close);
window.addEventListener('hashchange',()=>{stop();warm()});
window.addEventListener('practice-open',stop);window.addEventListener('pagehide',stop);
options();
if(new URLSearchParams(location.search).get('mode')==='tap-giang'&&location.hash==='#classroom')open();
function documentText(){
 const lesson=data[id],[[unit,title,en,goal,words,given]]=lesson,[note,task,key]=lesson[7];
 const head='<small>DANG360 MATH · TOÁN 10 · TẬP GIẢNG '+(id+1)+'</small><h1>'+esc(title)+'</h1><b>'+esc(en)+'</b>';
 const rows=lesson.slice(1,7).map(([a,v,b,w],i)=>'<article><h3>'+(i+1)+'. '+phases[i]+'</h3><p lang="en"><b>GV · '+esc(a)+'</b></p><p>'+esc(v)+'</p><p lang="en">HS · '+esc(b)+'</p><p>'+esc(w)+'</p></article>');
 return '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>'+esc(title)+'</title><style>@page{size:A4;margin:14mm}body{max-width:740px;margin:auto;padding:12px;color:#143451;font:15px/1.45 Arial,sans-serif}h1,h3,small{color:#006759;margin:8px 0}p{margin:3px 0}svg{display:block;width:100%;max-width:355px;margin:auto}article{border-top:1px solid #bdddd4;padding:6px 0;break-inside:avoid}section+section{break-before:page;margin-top:30px}@media print{body{font-size:10pt;padding:0}svg{max-width:300px}section+section{margin-top:0}h1{font-size:19pt}}</style><body><section>'+head+'<p>'+esc(chapters[unit-1].label)+'</p><p>Mục tiêu · '+esc(goal)+'</p><p>'+esc(words)+'</p><p>'+esc(given)+'</p><p><b>Tổ chức lớp · </b>'+esc(lesson[0][6])+'</p>'+lessonBoard(id,0)+rows.slice(0,3).join('')+'</section><section>'+head+lessonBoard(id,4,true)+rows.slice(3).join('')+'<h3>Lưu ý khi giảng</h3><p>'+esc(note.slice(1))+'</p><h3>Kiểm tra cuối giờ</h3><p>'+esc(task)+'</p><p><b>Đáp án</b> · '+esc(key)+'</p></section></body></html>';
}
get('save').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([documentText()],{type:'text/html;charset=utf-8'}));
 a.download='DANG360-Toan10-'+(id+1)+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
get('print').onclick=()=>{
 stop();const f=document.createElement('iframe');f.title='Kịch bản in';f.style.cssText='position:fixed;width:1px;height:1px;left:-10px;bottom:0;border:0';
 f.onload=()=>{f.contentWindow.onafterprint=()=>setTimeout(()=>f.remove(),500);f.contentWindow.focus();f.contentWindow.print()};
 f.srcdoc=documentText();document.body.append(f);
};
})();
