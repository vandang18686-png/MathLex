(()=>{
 const q=document.getElementById('query');
 for(const b of document.querySelectorAll('.quick button'))b.onclick=()=>{
   if(document.getElementById('saved-link').getAttribute('aria-pressed')==='true')document.getElementById('glossary-link').click();
   document.querySelector('[data-grade=""]').click();
   const lesson=document.getElementById('lesson');
   lesson.selectedIndex=0;lesson.dispatchEvent(new Event('change'));
   q.value=b.textContent;q.dispatchEvent(new Event('input',{bubbles:true}));
   if(innerWidth>700)q.focus({preventScroll:true});else q.blur();
   if(innerWidth<701)document.querySelector('.search-box').scrollIntoView({block:'start'});
 };
})();

