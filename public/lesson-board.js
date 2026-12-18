window.lessonBoard=(id,k,show=false)=>{
const teal='#007865',navy='#153855',gold='#b14e13',gray='#7992a3',blue='#3755ad',pale='#beece1';
let s='',note='';
const line=(x,y,u,v,c=navy,w=2,dash='')=>s+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const label=(x,y,t,c=navy,n=18)=>s+='<text x="'+x+'" y="'+y+'" font-size="'+n+'" fill="'+c+'" text-anchor="middle" font-weight="600">'+t+'</text>';
const dot=(x,y,r=4,c=navy,fill=c)=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+fill+'"/>';
const path=(d,c,w=2,f='none')=>s+='<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
function arrow(x,y,u,v,c){
 line(x,y,u,v,c,4);
 s+='<path fill="'+c+'" transform="translate('+u+' '+v+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')" d="M0 0L-15 -7V7Z"/>';
}
function axes(ox,oy,d,lo,hi,bottom,top){
 for(let a=lo;a<=hi;a++)line(ox+d*a,oy-d*top,ox+d*a,oy-d*bottom,'#ccdedf',1);
 for(let a=bottom;a<=top;a++)line(ox+d*lo,oy-d*a,ox+d*hi,oy-d*a,'#ccdedf',1);
 line(ox+lo*d,oy,ox+hi*d+10,oy);line(ox,oy-bottom*d,ox,oy-top*d-9);
 label(ox+hi*d+21,oy+5,'x');label(ox-14,oy-top*d,'y');label(ox-11,oy+16,'O',navy,14);
}
switch(id){
case 0:{
 const moved=k>=3,reverse=k===5;
 line(52,169,408,169,gray,2,'5 5');
 arrow(230,169,141,14.85,blue);
 if(reverse)arrow(230,169,52,169,teal);
 else{if(!moved||k===3)arrow(52,169,230,169,moved?'#86b8af':teal);if(moved)arrow(230,169,408,169,teal)}
 path('M192 169A38 38 0 0 1 211 136.09',gold,3);label(166,151,'60°',gold);
 if(moved&&!reverse){path('M208 130.9A44 44 0 0 1 274 169',blue,3);label(270,111,k>=4&&show?'120°':'?',blue,21)}
 for(const [x,t] of [[52,'A'],[230,'B'],[408,'D']])label(x,194,t);
 label(121,25,'C');note=reverse?'(BA, BC) = '+(show?'60°':'?'):moved?'AB = BD   ·   (BD, BC) = '+(show&&k===4?'120°':'?'):'(AB, BC) = ?';
 break}
case 1:
 dot(175,106,85,teal,k>=3?'#bbefe1':'#edfbf7');dot(285,106,85,blue,k>=3?'#d3e8ff':'#f5f7ff');
 path('M230 41.2A85 85 0 0 1 230 170.8A85 85 0 0 1 230 41.2',teal,2,k===5?'#fff':'#ffe2a9');
 label(116,32,'A',teal);label(343,32,'B',blue);label(144,112,k===5?'1, 2, 3':'1, 2');label(314,112,'4, 5');if(k<5)label(230,112,'3',gold);
 note=k===5?'B = {4, 5}   ·   A ∩ B = '+(show?'∅':'?'):k>=3?'A ∪ B = '+(show?'{1, 2, 3, 4, 5}':'?'):'A ∩ B = '+(show?'{3}':'?');break;
case 2:
 if(k>=4)path('M140 185V29L296 185Z','none',0,pale);
 axes(166,159,26,-1,6,-1,5);
 line(140,29,296,185,teal,3,k===5?'6 5':'');
 label(280,54,'x + y = 4',teal);
 if(k>=2){dot(166,55,4,blue,k===5?'white':blue);dot(270,159,4,blue,k===5?'white':blue);label(125,60,'(0, 4)',blue,15);label(295,148,'(4, 0)',blue,15)}
 if(k>=3)dot(166,159,5,gold);
 note=k===5?'x + y < 4':'x + y ≤ 4';break;
case 3:
 path('M74 171H354L161.5 19.45Z',navy,3,'#dcf6ee');
 label(56,178,'A');label(371,177,'C');label(164,16,'B');label(214,194,'8');label(96,85,'5');label(281,90,k===4&&show?'7':'?',gold,22);
 path('M113 171A39 39 0 0 0 93.5 137.23',gold,3);label(136,151,'60°',gold);
 note=k===5?'Nếu ∠A = 90° thì BC² = ?':k<2?'BC = ?':k===4&&show?'BC = √49 = 7':'BC² = 5² + 8² − 2 × 5 × 8 × cos 60°';break;
case 4:
 arrow(154,184,274,184,teal);if(k>0)arrow(274,184,274,24,blue);else line(274,184,274,24,gray,2,"5 4");
 if(k>=2)k===5?arrow(274,24,154,184,gold):arrow(154,184,274,24,gold);
 path('M259 184V169H274',navy);label(137,191,'A');label(291,191,'B');label(291,29,'C');label(214,174,'3',teal);label(289,109,'4',blue);if(k>=4&&show)label(191,99,'5',gold);
 note=k===5?'AB + BC + CA = '+(show?'0':'?'):'AB + BC = '+(k>2?'AC':'?');break;
case 5:{
 const a=[2,3,3,4,k===4?8:18];
 a.forEach((v,i)=>{const x=74+i*78;line(x,163,x,163-v*7,i===2?teal:i===4?gold:blue,37);label(x,151-v*7,v);label(x,188,i+1,gray,14)});
 line(42,163,418,163);
 if(k>=3&&show){const m=k===4?4:6;line(41,163-m*7,421,163-m*7,navy,2,'6 5');label(151,43,'Mean = '+m,navy)}
 note='Thời gian chờ (phút)'+(k>1?'   ·   Median = 3':'');break}
case 6:
 axes(162,167,32,-1,5,-1,4);label(148,140,'1',gray,14);label(194,185,'1',gray,14);
 path('M162 7Q226 263 290 7',teal,3);
 if(k>=2){line(226,10,226,176,blue,2,'5 5');label(226,193,'2',blue)}
 if(k>=3){dot(226,135,5,gold);label(301,135,'I(2, 1)',gold)}
 if(k>=4){dot(194,103,4,blue);dot(258,103,4,blue);line(194,103,258,103,blue,2,'4 3')}
 note='y = (x − 2)² + 1';break;
case 7:
 axes(179,126,22,-2,6,-3,5);label(224,144,'2',gray,14);label(166,109,'1',gray,14);dot(223,104,66,teal,'none');dot(223,104);label(210,99,'I');
 if(k<4){line(223,104,262.6,51.2,gold,3);dot(262.6,51.2,4,gold);label(300,44,'M(x, y)',gold);label(224,71,'3',gold);
 if(k>=2){line(223,104,262.6,104,blue,2,'5 3');line(262.6,104,262.6,51.2,blue,2,'5 3')}}
 else{line(223,104,289,104,gold,3);dot(289,104,4,gold);label(321,99,'(5, 1)',gold)}
 note=k>=3?'(x − 2)² + (y − 1)² = '+(show||k>3?'9':'?'):'I(2, 1)    ·    R = 3';break;
case 8:
 label(59,108,'Start',navy,15);[0,1,2].forEach(i=>{
 const y=39+65*i;line(88,103,175,y,teal,2);label(196,y+6,'S'+(i+1),teal);
 if(k>=2)for(let j=0;j<2;j++){const h=y-15+30*j;line(216,y,311,h,blue);label(356,h+6,'S'+(i+1)+' · T'+(j+1),blue,16);if(k===5&&i===2&&j===1)line(314,h,398,h,'#b93a32',3)}
 });note='S = shirt     ·     T = trousers';break;
case 9:
 for(let i=1;i<=6;i++){
 const x=42+(i-1)*75,hit=k>=2&&(k===4?i>=4:i>4);
 s+='<rect x="'+(x-29)+'" y="72" width="58" height="58" rx="10" fill="'+(hit?teal:'white')+'" stroke="'+teal+'" stroke-width="2"/>';
 const pts=[[0,0],[-14,-14],[14,14],[14,-14],[-14,14],[-14,0],[14,0]];
 (i===6?[1,2,3,4,5,6]:[0,1,2,3,4].slice(i%2?0:1,i%2?i:i+1)).forEach(q=>dot(x+pts[q][0],101+pts[q][1],3.6,hit?'white':navy));
 label(x,156,i,hit?teal:navy)}
 note=k===4?'X ≥ 4':k>=2?'X > 4':'Ω = {1, 2, 3, 4, 5, 6}';break;
}
const clean=note.replaceAll('<','&lt;');
if(id===0||id===4){
 const parts=note.split(/(AB|BC|BD|AC|BA|CA|0$)/g);
 let width=0;
 for(const x of parts)width+=x.length*10.8;
 let cur=230-width/2;
 for(const x of parts){let dx=x.length*10.8;
 if(/^(AB|BC|BD|AC|BA|CA|0)$/.test(x))path('M'+cur+' 211h'+dx+'l-5 -3m5 3-5 3',navy,1.6);
 s+='<text x="'+cur+'" y="230" xml:space="preserve" font-family="monospace" font-size="18" fill="'+navy+'">'+x+'</text>';cur+=dx}
}else label(230,226,clean,navy,note.length>34?16:18);
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 244" role="img" aria-label="'+clean+'" font-family="Arial,sans-serif" stroke-linejoin="round">'+s+'</svg>';
};
