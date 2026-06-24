const face=document.getElementById('face');
const hair=document.getElementById('hair');
const eyes=document.getElementById('eyes');
const nose=document.getElementById('nose');
const mouth=document.getElementById('mouth');

function fill(id,arr){
 const s=document.getElementById(id);
 arr.forEach(v=>{
   const o=document.createElement('option');
   o.value=v;
   o.textContent=v;
   s.appendChild(o);
 });
}

fill('skin',skins);
fill('hairColor',hairColors);
fill('hairStyle',hairStyles);
fill('eyeStyle',eyeStyles);
fill('eyebrowStyle',eyebrowStyles);
fill('noseStyle',noseStyles);
fill('mouthStyle',mouthStyles);

function render(){
 face.style.background=document.getElementById('skin').value;
 hair.style.background=document.getElementById('hairColor').value;

 eyes.innerHTML='';
 let size=15;
 if(document.getElementById('eyeStyle').value==='small') size=10;
 if(document.getElementById('eyeStyle').value==='large') size=20;

 ['65','140'].forEach(x=>{
   const e=document.createElement('div');
   e.style.position='absolute';
   e.style.left=x+'px';
   e.style.top='120px';
   e.style.width=size+'px';
   e.style.height=size+'px';
   e.style.background='black';
   e.style.borderRadius='50%';
   eyes.appendChild(e);
 });

 nose.innerHTML='<div style="position:absolute;left:106px;top:155px;width:8px;height:18px;background:#b78673"></div>';

 mouth.innerHTML='<div style="position:absolute;left:85px;top:195px;width:50px;height:8px;background:#a33;border-radius:20px"></div>';
}

document.querySelectorAll('select').forEach(s=>s.addEventListener('change',render));

document.getElementById('random').onclick=()=>{
 document.getElementById('skin').selectedIndex=Math.floor(Math.random()*skins.length);
 document.getElementById('hairColor').selectedIndex=Math.floor(Math.random()*hairColors.length);
 document.getElementById('eyeStyle').selectedIndex=Math.floor(Math.random()*eyeStyles.length);
 render();
};

document.getElementById('save').onclick=()=>{
 const data={};
 document.querySelectorAll('select').forEach(s=>data[s.id]=s.value);
 localStorage.setItem('avatar',JSON.stringify(data));
 alert('Saved.');
};

const save=localStorage.getItem('avatar');
if(save){
 const data=JSON.parse(save);
 Object.keys(data).forEach(k=>{
   const el=document.getElementById(k);
   if(el) el.value=data[k];
 });
}

render();
