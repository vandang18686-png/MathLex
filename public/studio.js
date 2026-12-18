(()=>{
const el=id=>document.getElementById(id);
const setup=el('challenge-setup');
function refresh(){
 const get=name=>el('challenge-'+name);
 const selected=name=>get(name).selectedOptions[0]?.textContent||'';
 const n=Number(get('length').value);
 el('round-size').textContent=n+' câu';
 el('round-detail').textContent=selected('grade')+' · '+selected('level');
}
setup.addEventListener('change',refresh);
new MutationObserver(refresh).observe(el('challenge-length'),{childList:true});
refresh();
const narrow=matchMedia('(max-width:840px)');
const setPanel=()=>{el('talk-config').open=!narrow.matches};
narrow.addEventListener('change',setPanel);setPanel();

document.querySelector('.formula-find').insertAdjacentHTML('afterbegin','<svg class="icon" aria-hidden="true"><use href="#search-icon"/></svg>');
const b=document.createElement('button');b.type='button';b.id='show-dialogue';b.textContent='Xem hội thoại ↓';
el('talk-config').append(b);
b.onclick=()=>{el('talk-config').open=false;el('talk-config').querySelector('summary').focus();el('talk-panel').scrollIntoView({block:'nearest'})};
})();

