(()=>{
const by=id=>document.getElementById(id),root=by('teaching'),old=by('dialogues');
const mode=by('teach-mode'),dialogues=by('dialogue-mode'),group=by('tc-group'),q=by('tc-query'),saved=by('tc-saved'),cards=by('tc-list'),accent=by('tc-accent'),vi=by('tc-vi'),info=by('tc-info');
const all=teachingData.flatMap(([name,rows],g)=>{
 group.add(new Option(name,g));
 return rows.map(([en,translation],i)=>({en,translation,name,g,id:g*30+i}));
});
const key='dang360-teacher-stars';let stars=new Set();
try{stars=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>all[i]))}catch{}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
let pos=0,selection=[],active;
const audio=mathSound.player();
function stop(){
 audio.pause();if(active){active.textContent='▶ Nghe';active.setAttribute('aria-pressed','false')}active=null;
}
audio.onended=stop;
const path=(i,v)=>'teach-audio/'+v+'/'+i+'.mp3';
function play(i,b){
 const same=active===b;stop();if(same)return;
 by('tc-error').textContent='';active=b;b.textContent='Ⅱ Dừng';b.setAttribute('aria-pressed','true');
 audio.src=path(i,accent.value);audio.playbackRate=+by('tc-rate').value;
 audio.play(b).catch(e=>{if(active===b&&e.name!=='AbortError'){stop();by('tc-error').textContent='Không tải được giọng mẫu. Vui lòng thử lại.'}});
}
function el(tag,t){const a=document.createElement(tag);a.textContent=t;return a}
function count(){saved.textContent='★ Đã lưu ('+stars.size+')'}
function render(){
 stop();count();cards.replaceChildren();by('tc-error').textContent='';
 saved.setAttribute('aria-pressed',String(only));
 const rows=selection.slice(pos,pos+3);
 info.textContent=rows.length?(pos+1)+'–'+(pos+rows.length)+' / '+selection.length+' câu':only&&!stars.size?'Nhấn ☆ bên cạnh câu muốn lưu để chuẩn bị bài.':'Không có câu phù hợp.';
 by('tc-prev').disabled=!pos;by('tc-next').disabled=pos+3>=selection.length;
 for(const {en,translation,id,name} of rows){
  const card=el('article',''),head=el('div',''),english=el('h3',en),trans=el('p',translation),bar=el('div',''),star=el('button',''),listen=el('button','▶ Nghe');
  const paint=()=>{star.textContent=stars.has(id)?'★':'☆';star.setAttribute('aria-pressed',String(stars.has(id)));star.setAttribute('aria-label',(stars.has(id)?'Bỏ lưu':'Lưu')+' · '+en)};
  paint();star.onclick=()=>{
   if(stars.has(id))stars.delete(id);else stars.add(id);
   paint();count();if(only)filter(false);
   try{localStorage.setItem(key,JSON.stringify([...stars]))}catch{by('tc-error').textContent='Chỉ lưu trong phiên này.'}
  };
  head.append(el('strong',name+' · '+(1+Math.floor((id%30)/3))),star);
  english.lang='en';trans.hidden=!vi.checked;
  listen.onclick=()=>play(id,listen);
  bar.append(listen,speaking.button(en,v=>path(id,v),()=>accent.value));
  card.append(head,english,trans,bar);cards.append(card);
 }
 if(!root.hidden&&location.hash==='#classroom')mathSound.warm(rows.map(r=>path(r.id,accent.value)));
}
let only=false;
function filter(reset=true){
 const needle=norm(q.value);
 selection=all.filter(r=>(!only||stars.has(r.id))&&(!group.value||r.g===+group.value)&&norm(r.en+' '+r.translation+' '+r.name).includes(needle));
 pos=reset?0:Math.min(pos,Math.max(0,Math.floor((selection.length-1)/3)*3));render();
}
function switchTo(on){
 window.dispatchEvent(new Event('practice-open'));
 root.hidden=!on;old.hidden=on;
 mode.setAttribute('aria-pressed',String(on));dialogues.setAttribute('aria-pressed',String(!on));
 by('tc-intro').textContent=on?'Chọn tình huống, nghe mẫu và tập giảng từng câu.':'Nghe câu hỏi, tự trả lời rồi đối chiếu với câu mẫu.';
 by('tc-kicker').textContent=on?'300 MẪU CÂU　 /　 DÀNH CHO GIÁO VIÊN':'200 HỘI THOẠI　 /　 TOÁN 10 · 11 · 12';
 if(on)render();
}
mode.onclick=()=>switchTo(true);dialogues.onclick=()=>switchTo(false);
saved.onclick=()=>{only=!only;if(only){q.value='';group.value=''}filter()};
group.onchange=()=>filter();q.oninput=()=>filter();
vi.onchange=()=>{for(const p of cards.querySelectorAll('p'))p.hidden=!vi.checked};
accent.onchange=render;by('tc-rate').onchange=()=>audio.playbackRate=+by('tc-rate').value;
by('tc-reset').onclick=()=>{only=false;group.value=q.value='';filter()};
function move(delta){pos+=delta;render();if(info.getBoundingClientRect().top<0)info.scrollIntoView({block:'start'})}
by('tc-prev').onclick=()=>move(-3);by('tc-next').onclick=()=>move(3);
window.addEventListener('practice-open',stop);window.addEventListener('hashchange',stop);
filter();
})();
