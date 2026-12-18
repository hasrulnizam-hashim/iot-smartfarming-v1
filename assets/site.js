(function(){
  var key='iotsf:'+location.pathname;
  function load(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch(e){return{}}}
  function save(d){try{localStorage.setItem(key,JSON.stringify(d))}catch(e){}}
  var st=load();
  document.querySelectorAll('li.task input').forEach(function(c,i){
    if(st['c'+i])c.checked=true;
    c.addEventListener('change',function(){var d=load();d['c'+i]=c.checked;save(d)});
  });
  document.querySelectorAll('td.chk input').forEach(function(c,i){
    if(st['k'+i])c.checked=true;
    c.addEventListener('change',function(){var d=load();d['k'+i]=c.checked;save(d)});
  });
  document.querySelectorAll('textarea').forEach(function(t,i){
    if(st['t'+i])t.value=st['t'+i];
    t.addEventListener('input',function(){var d=load();d['t'+i]=t.value;save(d)});
  });
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click',function(){
      var txt=b.parentNode.querySelector('code').innerText;
      var ok=function(){b.textContent='Disalin ✓';b.classList.add('done');setTimeout(function(){b.textContent='Salin';b.classList.remove('done')},1500)};
      if(navigator.clipboard){navigator.clipboard.writeText(txt).then(ok,function(){})}
    });
  });
  var m=document.querySelector('.menu');
  if(m)m.addEventListener('click',function(){document.body.classList.toggle('open')});
  // slides
  var v=document.querySelector('.viewer');
  if(v){
    var stage=v.querySelector('.stage'),ss=v.querySelectorAll('.deck section'),n=0,cnt=document.querySelector('.count');
    var h=parseInt((location.hash||'').replace('#slide-',''),10);if(h>0&&h<=ss.length)n=h-1;
    function fit(){var s=v.clientWidth/1920;stage.style.transform='scale('+s+')';if(document.fullscreenElement===v){var sh=v.clientHeight/1080;s=Math.min(s,sh);stage.style.transform='scale('+s+')';stage.style.left=((v.clientWidth-1920*s)/2)+'px';stage.style.top=((v.clientHeight-1080*s)/2)+'px'}else{stage.style.left='0';stage.style.top='0'}}
    function show(i){n=Math.max(0,Math.min(ss.length-1,i));ss.forEach(function(s,k){s.classList.toggle('cur',k===n)});cnt.textContent=(n+1)+' / '+ss.length;history.replaceState(null,'','#slide-'+(n+1))}
    document.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){show(n+parseInt(b.dataset.go,10))})});
    document.querySelector('[data-fs]').addEventListener('click',function(){if(v.requestFullscreen)v.requestFullscreen()});
    document.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key===' '||e.key==='PageDown'){e.preventDefault();show(n+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){show(n-1)}else if(e.key==='f'||e.key==='F'){if(v.requestFullscreen)v.requestFullscreen()}});
    window.addEventListener('resize',fit);document.addEventListener('fullscreenchange',fit);
    fit();show(n);
  }
})();
