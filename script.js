
const app=document.getElementById('app');
let step=0;
const pages=[
['❌','เลือกอันนี้ไม่ถูกนะ','ลองใหม่อีกครั้ง ❤️'],
['🥺','แน่ใจเหรอ','เค้าตั้งใจถามเลยนะ'],
['😭','ใจร้ายจัง','กลับไปเลือกใหม่อีกที'],
['😤','ยังเลือกผิดอีก','เหลืออีกนิดเดียว'],
['😡','ไม่มีตัวเลือกนี้แล้ว','เหลือแค่ "เป็น" ❤️']
];
function home(){
app.innerHTML=`<div class="card fade"><h1>💖 เป็นแฟนกันไหม 💖</h1><p>เค้าตั้งใจถามนะ</p><button id=yes>เป็น ❤️</button><button id=no>ไม่เป็น 💔</button></div>`;
const no=document.getElementById('no');
const yes=document.getElementById('yes');
if(step>=4){no.remove();yes.style.transform='scale(1.2)';}
else{
const mv=()=>{no.style.left=Math.random()*(innerWidth-120)+'px';no.style.top=Math.random()*(innerHeight-60)+'px';}
mv();no.onclick=()=>message();no.onmouseover=step>=2?mv:null;
}
yes.onclick=success;
}
function message(){
const p=pages[Math.min(step,pages.length-1)];
step++;
app.innerHTML=`<div class="card fade"><h1>${p[0]}</h1><h2>${p[1]}</h2><p>${p[2]}</p><button id=b>🔄 กลับไปเลือกใหม่</button></div>`;
b.onclick=home;
}
function success(){
app.innerHTML=`<div class="card fade"><h1>🥰 เย้!!</h1><p>ดีใจมากเลย เป็นแฟนเค้าแล้ว ❤️<br>ห้ามนอกใจไปมีคนอื่นเด็ดขาดนะ 💖<br>งอนกันก็คุยกัน อยู่ด้วยกันนาน ๆ นะ<br><b>รักนะ จุ๊บๆ 😘</b></p><button onclick="alert('สัญญาแล้วนะ ❤️')">💖 สัญญา 💖</button></div>`;
}
home();
