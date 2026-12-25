(function(){
/* TEMPORARY: PDF links point to this site's own pdf/ folder. Until CALI's files are copied there, they open from the
   current website instead. After copying the folder, delete the next line. */
document.querySelectorAll('a[href^="pdf/"]').forEach(function(a){a.href='https://creditaccesslife.in/'+a.getAttribute('href')});
/* Forms that open the visitor's email app with the details filled in. They need no server. */
document.querySelectorAll('form[data-mail]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var b=[].slice.call(f.querySelectorAll('[name]')).filter(function(x){return x.value}).map(function(x){return x.name+': '+x.value}).join('\r\n');
location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(b);
f.querySelector('.msg').hidden=false})});
var m=document.getElementById('menu'),n=document.getElementById('nav');
if(m){var set=function(o){n.classList.toggle('open',o);m.textContent=o?'Close':'Menu';m.setAttribute('aria-expanded',o)};
m.onclick=function(){set(!n.classList.contains('open'))};n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);m.focus()}})}
var r=document.querySelector('.ribbon2'),b=r&&r.querySelector('button');
if(b)b.onclick=function(){var off=r.classList.toggle('off');b.setAttribute('aria-label',off?'Play moving text':'Pause moving text');b.textContent=off?'▶':'❚❚'};
document.querySelectorAll('.copy').forEach(function(c){c.onclick=function(){var ok=function(){c.textContent='Copied';setTimeout(function(){c.textContent='Copy'},1600)};
if(navigator.clipboard)navigator.clipboard.writeText(c.dataset.v).then(ok,function(){});}});
var tl=document.querySelector('[role=tablist]');
if(tl){var ts=[].slice.call(tl.querySelectorAll('[role=tab]'));
var show=function(t,f){ts.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()};
ts.forEach(function(t,i){t.onclick=function(){show(t)};t.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();show(ts[(i+d+ts.length)%ts.length],true)}}});
var fromHash=function(){var h=ts.filter(function(t){return '#'+t.getAttribute('aria-controls')===location.hash})[0];if(h){show(h);tl.scrollIntoView()}};fromHash();addEventListener('hashchange',fromHash)}
var fs=document.querySelectorAll('.filt button');
fs.forEach(function(f){f.onclick=function(){fs.forEach(function(x){x.setAttribute('aria-pressed',x===f)});document.querySelectorAll('[data-fy]').forEach(function(r){r.hidden=f.value!=='all'&&r.dataset.fy!==f.value})}});
})();
