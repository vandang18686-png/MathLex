(() => {
  const $ = id => document.getElementById(id);
  const data = window.formulaData;
  const grid = $('formula-grid'), quiz = $('formula-quiz'), search = $('formula-search'), topic = $('formula-topic');
  const player = mathSound.player();
  const norm = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[{}^\\\s]/g,'');
  const aliases = {sqrt:'√',infty:'∞',pi:'π',int:'∫',sum:'∑',times:'×',div:'÷',ne:'≠',geq:'≥',leq:'≤',theta:'θ',alpha:'α',beta:'β',overrightarrow:'vector',vec:'vector',cup:'∪',cap:'∩',in:'∈',parallel:'∥',perp:'⊥',mid:'|',to:'→'};
  for(const r of data){
    const plain = r.tex.replace(/\\([a-zA-Z]+)/g,(_,name)=>aliases[name]||name);
    r.key = norm([r.tex,plain,r.topic,r.vi,r.en,plain.replaceAll('vector',''),r.tex.includes('frac')?'phân số fraction':'',r.topic.startsWith('Đạo')?'derivative calculus':''].join(' ')).replaceAll('−','-').replaceAll('′',"'");
  }
  for(const name of new Set(data.map(r=>r.topic)))topic.add(new Option(name,name));
  let stars=new Set(),onlyStars=false,limit=12,selection=[],active,round,voice='us';
  try{stars=new Set(JSON.parse(localStorage.getItem('formula-stars-v1')||'[]'))}catch{}
  const button=(label,fn,cls='')=>{
    const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;return b;
  };
  const node=(name,text,cls='')=>{const e=document.createElement(name);e.textContent=text;e.className=cls;return e};
  let pausedButton=null;
  function indicate(b,playing){
    if(!b.dataset.label)b.dataset.label=b.getAttribute('aria-label')||'Nghe '+b.textContent.slice(1).trim();
    b.textContent=b.textContent.replace(/^(▶|❚❚)/,playing?'❚❚':'▶');
    b.setAttribute('aria-pressed',String(playing));
    b.setAttribute('aria-label',b.dataset.label.replace(/^Nghe/,playing?'Tạm dừng':'Nghe'));
  }
  window.addEventListener('practice-open',stop);
  function stop(){
    player.pause();
    if(pausedButton)indicate(pausedButton,false);
    if(active)indicate(active,false);
    active=pausedButton=null;
  }
  function play(r,v,b){
    if(active===b){
      stop();pausedButton=b;
      b.setAttribute('aria-label',b.dataset.label.replace(/^Nghe/,'Tiếp tục'));
      return;
    }
    const resume=pausedButton===b;
    stop();
    $('formula-error').textContent='';
    if(!resume)player.src='formula-audio/'+v+'/'+r.id+'.mp3';
    player.playbackRate=Number($('formula-speed').value);
    active=b;indicate(b,true);
    player.play(b).catch(err=>{
      if(err.name!=='AbortError'&&active===b){ stop();$('formula-error').textContent='Chưa phát được âm thanh. Hãy kiểm tra kết nối và thử lại.'; }
    });
  }
  player.onended=stop;
  $('formula-speed').onchange=()=>{player.playbackRate=Number($('formula-speed').value)};
  function notation(r){
    const n=node('div','','formula-math');
    n.innerHTML=r.math;
    return n;
  }
  function updateStars(){
    $('formula-stars').textContent=(onlyStars?'★':'☆')+' Công thức ('+stars.size+')';
    $('formula-stars').setAttribute('aria-pressed',String(onlyStars));
  }
  const path=(r,v)=>'formula-audio/'+v+'/'+r.id+'.mp3';
  mathSound.visible($('formulas'),'.reading',el=>['us','uk'].map(v=>path(el.dataset,v)));
  function card(r){
    const el=node('article','','reading');
    el.dataset.id=r.id;
    const head=node('div','','formula-row');
    const star=button('',()=>{
      if(stars.has(r.id))stars.delete(r.id);else stars.add(r.id);
      try{localStorage.setItem('formula-stars-v1',JSON.stringify([...stars]))}catch{}
      paint();updateStars();if(onlyStars&&!round)render();
    },'read-star');
    function paint(){
      const saved=stars.has(r.id);star.textContent=saved?'★':'☆';
      star.setAttribute('aria-label',(saved?'Bỏ lưu ':'Lưu ')+r.vi);star.setAttribute('aria-pressed',String(saved));
    }
    paint();head.append(node('span',r.topic),star);
    const en=node('h3',r.en);en.lang='en';
    const audio=node('div','','read-controls');
    for(const v of ['us','uk']){
      const name=v==='us'?'Anh–Mỹ':'Anh–Anh';
      const b=button('▶  '+name,()=>{voice=v;play(r,v,b)});
      b.setAttribute('aria-label','Nghe '+name+' • '+r.en);
      audio.append(b);
    }
    audio.append(speaking.button(r.en,v=>path(r,v),()=>voice));
    const ipa=node('details','');
    ipa.append(node('summary','Phiên âm IPA'),node('p','US  /'+r.us+'/'),node('p','UK  /'+r.uk+'/'));
    el.append(head,notation(r),en,node('p',r.vi),audio,ipa);
    return el;
  }
  function render(){
    stop();quiz.hidden=true;round=null;$('formula-library').hidden=false;
    $('listen-test').textContent='Luyện nghe →';
    const q=norm(search.value).replaceAll('−','-').replaceAll('′',"'");
    selection=data.filter(r=>(!onlyStars||stars.has(r.id))&&(!topic.value||topic.value===r.topic)&&r.key.includes(q));
    $('formula-section').textContent=topic.value||(onlyStars?'Đã lưu':'Tất cả chủ đề');
    $('formula-count').textContent=selection.length+' công thức';
    grid.replaceChildren(...selection.slice(0,limit).map(card));
    if(!selection.length)grid.append(node('p',onlyStars?'Chưa có công thức đã lưu phù hợp.':'Không có kết quả. Thử từ khóa khác.'),button('Xem tất cả',()=>{onlyStars=false;topic.value=search.value='';reset()}));
    $('formula-more').hidden=limit>=selection.length;
    $('listen-test').disabled=!selection.length;
    updateStars();
  }
  function reset(){limit=12;render()}
  search.oninput=topic.onchange=reset;
  $('formula-more').onclick=()=>{limit+=12;render()};
  $('formula-stars').onclick=()=>{onlyStars=!onlyStars;topic.value=search.value='';reset()};
  function shuffle(arr){
    const copy=[...arr];
    for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
    return copy;
  }
  function begin(){startRound(selection)}
  function startRound(pool){
    stop();round={items:shuffle(pool).slice(0,5),i:0,score:0,missed:[]};
    $('formula-library').hidden=true;quiz.hidden=false;$('listen-test').textContent='Về danh sách';
    ask();
  }
  function ask(){
    stop();quiz.replaceChildren();
    const {i,items,score}=round;
    if(i===items.length){
      const missed=round.missed;
      const title=node('h2','Bạn trả lời đúng '+score+'/'+items.length+' câu');
      title.tabIndex=-1;
      const actions=node('div','','review-actions');
      if(missed.length)actions.append(button('Luyện lại '+missed.length+' câu sai',()=>startRound(missed.map(m=>m.correct))));
      actions.append(button('Lượt mới',begin),button('Về danh sách',render));
      quiz.append(title,actions);
      if(missed.length){
        const list=node('div','','review-list');
        for(const {number,correct,chosen} of missed){
          const el=card(correct);
          const note=node('details','','review-choice');
          note.append(node('summary','Xem đáp án bạn đã chọn'),notation(chosen),node('p',chosen.en+' — '+chosen.vi));
          el.prepend(node('strong','Câu '+number+' · Công thức đúng'));
          el.append(note);
          list.append(el);
        }
        quiz.append(list);
      }
      title.focus({preventScroll:true});
      quiz.scrollIntoView({block:'start'});
      return;
    }
    const correct=items[i];
    mathSound.warm([path(correct,voice),path(correct,voice==='us'?'uk':'us'),...items.slice(i+1,i+3).map(r=>path(r,voice))]);
    const alternatives=shuffle(data.filter(r=>r.topic===correct.topic&&r.id!==correct.id)).slice(0,3);
    quiz.append(node('h2','Câu '+(i+1)+' / '+items.length+' · Nghe và chọn công thức'));
    const listen=node('div','','read-controls');
    for(const v of ['us','uk']){
      const b=button(v==='us'?'▶  Anh–Mỹ':'▶  Anh–Anh',()=>{voice=v;play(correct,v,b)});
      listen.append(b);
    }
    const choices=node('div','','read-choices'),feedback=node('div','','read-feedback');
    feedback.setAttribute('aria-live','polite');
    for(const r of shuffle([correct,...alternatives])){
      const b=button('',()=>{
        stop();
        for(const choice of choices.children){
          choice.disabled=true;if(+choice.dataset.id===correct.id)choice.classList.add('right');
        }
        if(r===correct)round.score++;else {
          b.classList.add('wrong');
          round.missed.push({number:i+1,correct,chosen:r});
        }
        feedback.append(node('strong',r===correct?'Chính xác!':'Đáp án đúng được đánh dấu ✓'),notation(correct),node('p',correct.en+' — '+correct.vi),button(i+1===items.length?'Xem kết quả':'Câu tiếp theo →',()=>{round.i++;ask()}));
        feedback.scrollIntoView({block:'nearest'});
      });
      b.dataset.id=r.id;b.append(notation(r));choices.append(b);
    }
    quiz.append(listen,choices,feedback);
    quiz.scrollIntoView({block:'nearest'});
    listen.children[voice==='us'?0:1].click();
  }
  $('listen-test').onclick=()=>round?render():begin();
  window.addEventListener('hashchange',()=>{stop();if(location.hash==='#formulas')window.scrollTo(0,0)});
  render();
})();
