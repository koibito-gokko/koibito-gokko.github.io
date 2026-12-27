(()=>{
const $=s=>document.querySelector(s), tracks=[...document.querySelectorAll('.track')],a=$('audio'),ch=$('#chapter'),ep=$('#episode'),status=$('#status'),key='koibito-story:position:';
let index=-1,last=0;
function read(k){try{return localStorage.getItem(key+k)}catch{return null}}
function save(k,v){try{localStorage.setItem(key+k,v)}catch{}}
function remember(){if(index>=0&&a.currentTime>0){save('last',tracks[index].dataset.src);save(tracks[index].dataset.src,a.ended?0:a.currentTime)}}
for(const c of new Set(tracks.map(t=>t.dataset.ch)))ch.add(new Option('第'+c+'章',c));
function pick(i,play=false){
 if(!tracks[i])return;
 if(i!==index){
 remember();a.pause();index=i;
 const row=tracks[i],d=row.dataset;
 ch.value=d.ch;ep.replaceChildren();
 tracks.forEach((t,j)=>{if(t.dataset.ch===d.ch)ep.add(new Option(t.dataset.name+'　'+t.dataset.time,j))});
 ep.value=i;$('#art').src=row.querySelector('img').src;$('#playing').textContent='第'+d.ch+'章　'+d.name;$('#read').href=row.querySelector('a').href;
 $('#back').disabled=i===0;$('#next').disabled=i===tracks.length-1;
 const time=Number(read(d.src))||0;
 status.textContent=time>=1?'前回の続き（'+Math.floor(time/60)+'分'+Math.floor(time%60)+'秒）から再生できます。':'';
 a.src=d.src;if(time>=1)a.currentTime=time;
 }
 if(play)a.play().catch(()=>{if(index===i)status.textContent='再生ボタンを押してください。'});
}
tracks.forEach((t,i)=>t.querySelector('button').onclick=()=>{pick(i,true);location.hash='listen'});
ch.onchange=()=>pick(tracks.findIndex(t=>t.dataset.ch===ch.value));
ep.onchange=()=>pick(Number(ep.value));
$('#back').onclick=()=>pick(index-1,true);$('#next').onclick=()=>pick(index+1,true);
a.onplay=()=>{status.textContent='';save('last',tracks[index].dataset.src)};
a.onerror=()=>status.textContent='音声を読み込めませんでした。';
a.ontimeupdate=()=>{if(Date.now()-last>2000){remember();last=Date.now()}};
a.onpause=remember;a.onseeked=remember;window.addEventListener('pagehide',remember);
a.onended=()=>{remember();if($('#auto').checked&&tracks[index+1])pick(index+1,true)};
pick(Math.max(0,tracks.findIndex(t=>t.dataset.src===read('last'))));
})();
;(()=>{
const choices=document.querySelectorAll('.moods button');
choices.forEach(b=>b.onclick=()=>choices.forEach(t=>{
 t.setAttribute('aria-pressed',String(b===t));
 document.getElementById(t.getAttribute('aria-controls')).hidden=t!==b;
}));
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>{
 document.querySelector('.track[data-src="'+b.dataset.play+'"] button').click();
});
})();
