(()=>{
const rows=[
 [
  "Đọc đề",
  "What are we trying to find?",
  "Ta cần tìm gì?",
  "We need to find the area of the triangle.",
  "Ta cần tìm diện tích tam giác."
 ],
 [
  "Đọc đề",
  "What information are we given?",
  "Đề bài cho biết những gì?",
  "We know the base and the height.",
  "Ta biết độ dài đáy và chiều cao."
 ],
 [
  "Đọc đề",
  "Which formula should we use?",
  "Ta nên dùng công thức nào?",
  "We multiply the base by the height and divide by two.",
  "Ta nhân độ dài đáy với chiều cao rồi chia cho hai."
 ],
 [
  "Đọc đề",
  "What if the base is six and the height is four?",
  "Nếu đáy dài sáu đơn vị và chiều cao là bốn đơn vị thì sao?",
  "The area is twelve square units.",
  "Diện tích là mười hai đơn vị vuông."
 ],
 [
  "Đọc đề",
  "Why do we divide by two?",
  "Vì sao ta chia cho hai?",
  "The triangle has half the area of a parallelogram with the same base and height.",
  "Diện tích tam giác bằng một nửa diện tích hình bình hành có cùng đáy và chiều cao."
 ],
 [
  "Đại số",
  "How do we solve two x plus three equals eleven?",
  "Ta giải phương trình 2x + 3 = 11 thế nào?",
  "First, we subtract three from both sides.",
  "Trước tiên, ta trừ cả hai vế cho 3."
 ],
 [
  "Đại số",
  "What equation do we get after subtracting three?",
  "Sau khi trừ đi 3, ta được phương trình nào?",
  "Two x equals eight.",
  "2x bằng 8."
 ],
 [
  "Đại số",
  "How can we isolate x now?",
  "Bây giờ làm thế nào để tách x ra?",
  "We divide both sides by two.",
  "Ta chia cả hai vế cho 2."
 ],
 [
  "Đại số",
  "What is the value of x?",
  "Giá trị của x là bao nhiêu?",
  "The solution is four.",
  "Nghiệm là 4."
 ],
 [
  "Đại số",
  "How can we check our answer?",
  "Ta kiểm tra đáp án bằng cách nào?",
  "We substitute four for x in the original equation.",
  "Ta thay x bằng 4 trong phương trình ban đầu."
 ],
 [
  "Hàm số",
  "What does the horizontal axis represent?",
  "Trục ngang biểu diễn đại lượng nào?",
  "It represents time in seconds.",
  "Trục ngang biểu diễn thời gian tính bằng giây."
 ],
 [
  "Hàm số",
  "What does the vertical axis show?",
  "Trục đứng biểu diễn gì?",
  "It shows distance in metres.",
  "Trục đứng biểu diễn quãng đường tính bằng mét."
 ],
 [
  "Hàm số",
  "What does the slope of this distance versus time graph tell us?",
  "Hệ số góc của đồ thị quãng đường theo thời gian cho ta biết gì?",
  "It tells us the speed.",
  "Nó cho ta biết tốc độ."
 ],
 [
  "Hàm số",
  "What does a horizontal segment mean here?",
  "Ở đây, một đoạn nằm ngang có ý nghĩa gì?",
  "The object is at rest during that interval.",
  "Vật đứng yên trong khoảng thời gian đó."
 ],
 [
  "Hàm số",
  "How fast is the object moving if it travels ten metres in two seconds at a constant speed?",
  "Nếu vật đi đều được 10 mét trong 2 giây thì tốc độ là bao nhiêu?",
  "It moves at five metres per second.",
  "Vật chuyển động với tốc độ 5 mét mỗi giây."
 ],
 [
  "Xác suất",
  "How many outcomes are possible when we roll a standard die once?",
  "Gieo một con xúc xắc thông thường một lần thì có bao nhiêu kết quả có thể xảy ra?",
  "There are six possible outcomes.",
  "Có sáu kết quả có thể xảy ra."
 ],
 [
  "Xác suất",
  "Are all six outcomes equally likely?",
  "Cả sáu kết quả có đồng khả năng xảy ra không?",
  "Yes, if the die is fair.",
  "Có, nếu xúc xắc cân đối và đồng chất."
 ],
 [
  "Xác suất",
  "Which outcomes give us an even number?",
  "Những kết quả nào cho ta số chẵn?",
  "Two, four and six are even.",
  "Hai, bốn và sáu là các số chẵn."
 ],
 [
  "Xác suất",
  "What is the probability of rolling an even number on a fair die?",
  "Xác suất gieo được số chẵn với xúc xắc cân đối và đồng chất là bao nhiêu?",
  "Three out of six, or one half.",
  "Ba phần sáu, tức là một phần hai."
 ],
 [
  "Xác suất",
  "Can we roll a seven with this die?",
  "Ta có thể gieo được mặt bảy chấm với xúc xắc này không?",
  "No, the probability is zero.",
  "Không, xác suất bằng không."
 ]
];
const $=id=>document.getElementById('talk-'+id);
const topics=[...new Set(rows.map(r=>r[0]))];
const player=mathSound.player();
let index=0,active=null,paused=null;
function stop(){
 player.pause();
 if(active){active.textContent='▶ Nghe';active.setAttribute('aria-pressed','false')}
 active=paused=null;
}
function play(n,b){
 if(active===b){stop();paused=b;return}
 const resume=paused===b;
 stop();$('error').textContent='';
 if(!resume)player.src='talk-audio/'+$('voice').value+'/'+n+'.mp3';
 player.playbackRate=+$('speed').value;
 active=b;b.textContent='❚❚ Tạm dừng';b.setAttribute('aria-pressed','true');
 player.play(b).catch(e=>{if(active===b&&e.name!=='AbortError'){stop();$('error').textContent='Chưa phát được âm thanh. Em thử lại nhé.'}});
}
player.onended=stop;
function el(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
function warm(){
 if(location.hash==='#classroom')mathSound.warm([0,1,2,3].map(k=>index*2+k).filter(n=>n<rows.length*2).map(n=>'talk-audio/'+$('voice').value+'/'+n+'.mp3'));
}
function show(){
 warm();
 stop();$('error').textContent='';
 const row=rows[index],group=topics.indexOf(row[0]),step=index%5;
 [...$('topics').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
 $('step').textContent=row[0]+'  ·  Hội thoại '+(step+1)+' / 5';
 const examples=['Find the area of a triangle with a base of 6 units and a height of 4 units.','Solve the equation 2x + 3 = 11.','A distance–time graph shows time (s) along the horizontal axis and distance (m) along the vertical axis.','Roll a fair six-sided die numbered 1 to 6.'];
 const hints=['Tính diện tích tam giác có đáy dài 6 đơn vị và chiều cao 4 đơn vị.','Giải phương trình 2x + 3 = 11.','Đồ thị quãng đường theo thời gian có trục ngang chỉ thời gian (s), trục đứng chỉ quãng đường (m).','Gieo một con xúc xắc cân đối có sáu mặt đánh số từ 1 đến 6.'];
 const prompt=el('div',examples[group]);prompt.lang='en';
 $('step').append(prompt,el('span',hints[group]));
 $('turns').replaceChildren();
 function add(k){
  const box=el('div',''),head=el('div',''),b=el('button','▶ Nghe');
  b.onclick=()=>play(index*2+k,b);
  head.append(el('strong',k?'Học sinh':'Giáo viên'),b);
  const phrase=el('p',row[1+k*2]);phrase.lang='en';
  box.append(head,phrase,el('p',row[2+k*2]));
  $('turns').append(box);
 }
 add(0);
 if($('practice').checked){
  const reveal=el('button','Xem câu trả lời mẫu');
  reveal.onclick=()=>{reveal.remove();add(1);$('turns').lastChild.querySelector('button').focus()};
  $('turns').append(reveal);
 }else add(1);
 $('prev').disabled=index===0;
 $('next').textContent=index===rows.length-1?'Học lại từ đầu':step===4?'Chủ đề sau →':'Câu sau →';
}
topics.forEach(t=>{const b=el('button',t);b.onclick=()=>{index=rows.findIndex(r=>r[0]===t);show()};$('topics').append(b)});
$('prev').onclick=()=>{if(index>0){index--;show()}};
$('next').onclick=()=>{index=(index+1)%rows.length;show()};
$('practice').onchange=show;
$('voice').onchange=()=>{stop();warm()};
$('speed').onchange=()=>player.playbackRate=+$('speed').value;
window.addEventListener('hashchange',()=>{stop();warm();if(location.hash==='#classroom')window.scrollTo(0,0)});
show();
})();