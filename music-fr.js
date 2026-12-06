(function(){
var T={
 marrakesh:{src:'/sleepandsupper-guide/audio/1-marrakesh-ambient.mp3',title:'Marrakesh Ambient',artist:'TreasureSounds',url:'https://freesound.org/people/TreasureSounds/sounds/331030/',lic:'CC0'},
 france:{src:'/sleepandsupper-guide/audio/2-one-night-in-france.mp3',title:'One Night In France',artist:'HoliznaCC0',url:'https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/one-night-in-france-lofi-nostalgic-chill/',lic:'CC0'}
};
var def=document.body.getAttribute('data-track'); if(!def||!T[def])return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var VOL=0.3,FADE=reduce?0:2200,on=false,cur=null,els={};
var probe=new Audio();probe.volume=0.5;var canVol=probe.volume===0.5;
function el(k){if(!els[k]){var a=new Audio();a.src=T[k].src;a.loop=true;a.preload='none';a.volume=0;els[k]=a;}return els[k];}
function ramp(a,to,done){
 if(!canVol||!FADE){a.volume=canVol?to:1;if(done)done();return;}
 var from=a.volume,t0=performance.now();
 (function s(n){var p=Math.min(1,(n-t0)/FADE);a.volume=from+(to-from)*p;if(p<1)requestAnimationFrame(s);else if(done)done();})(t0);
}
function play(k){
 if(k===cur)return;var old=cur&&els[cur];cur=k;var a=el(k);
 if(!canVol){if(old)old.pause();a.volume=1;a.play();ui();return;}
 a.volume=0;var p=a.play();if(p&&p.catch)p.catch(function(){});
 ramp(a,VOL);if(old)ramp(old,0,function(){old.pause();});ui();
}
function stop(){on=false;for(var k in els){(function(a){ramp(a,0,function(){a.pause();});})(els[k]);}cur=null;ui();}
var box=document.createElement('div');box.className='ssm';
box.innerHTML='<button type="button" class="ssm-b" aria-pressed="false"></button><span class="ssm-c" aria-live="polite"></span>';
document.body.appendChild(box);
var b=box.querySelector('button'),c=box.querySelector('.ssm-c');
function ui(){
 b.setAttribute('aria-pressed',on);
 b.textContent=on?'\u266A Mettre la musique en pause':'\u266A Lancer la musique';
 if(on&&cur){var t=T[cur];c.innerHTML='En cours : '+t.title+' par <a href="'+t.url+'" rel="noopener">'+t.artist+'</a> ('+t.lic+') \u00B7 <a href="credits.html">crédits</a>';}
 else c.innerHTML='Facultative, désactivée par défaut. <a href="credits.html">Crédits de la musique</a>';
}
var secs=[].slice.call(document.querySelectorAll('[data-track]')).filter(function(n){return n!==document.body&&T[n.getAttribute('data-track')];});
var want=def;
if('IntersectionObserver' in window&&secs.length){
 var vis=new Set();
 var io=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target);});
  var k=def;if(vis.size){var best=null;vis.forEach(function(n){if(!best||n.getBoundingClientRect().top>best.getBoundingClientRect().top)best=n;});k=best.getAttribute('data-track');}
  want=k;if(on)play(k);
 },{rootMargin:'-40% 0px -40% 0px'});
 secs.forEach(function(n){io.observe(n);});
}
b.addEventListener('click',function(){if(on)stop();else{on=true;play(want);}});
ui();
})();
