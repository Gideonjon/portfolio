(function(){
  /* copy buttons */
  var toast=document.getElementById('toast'),tm;
  function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(tm);tm=setTimeout(function(){toast.classList.remove('show');},2000);}
  function oldCopy(t){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}a.remove();return ok;}
  function copy(t){
    if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t).then(function(){return true;},function(){return oldCopy(t);});
    return Promise.resolve(oldCopy(t));
  }
  document.querySelectorAll('.copy').forEach(function(b){
    var fig=b.closest('.code'),name=fig.querySelector('figcaption span').textContent;
    b.setAttribute('aria-label','Copy '+name);
    b.addEventListener('click',function(){
      copy(fig.querySelector('code').textContent).then(function(ok){
        if(!ok){say('Couldn’t copy. Select the code and copy it yourself.');return;}
        b.textContent='Copied';b.classList.add('done');say(name==='Terminal'?'Command copied':name+' copied');
        clearTimeout(b._t);b._t=setTimeout(function(){b.textContent='Copy';b.classList.remove('done');},2000);
      });
    });
  });

  /* highlight the current section in the side menu */
  var links=[].slice.call(document.querySelectorAll('aside a')),heads=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1));});
  function mark(){var n=-1;heads.forEach(function(h,i){if(h.getBoundingClientRect().top<140)n=i;});links.forEach(function(a,i){a.classList.toggle('on',i===n);});}
  if(links.length){addEventListener('scroll',mark,{passive:true});mark();}

  /* slide viewer */
  var lb=document.getElementById('lb');if(!lb)return;
  var items=[].slice.call(document.querySelectorAll('.strip button')),im=lb.querySelector('img'),idx=0,last;
  function view(i){idx=(i+items.length)%items.length;var s=items[idx].querySelector('img');im.src=s.src;im.alt=s.alt;}
  function close(){lb.classList.remove('open');if(last)last.focus();}
  items.forEach(function(b,i){b.addEventListener('click',function(){last=b;view(i);lb.classList.add('open');lb.querySelector('[data-a=close]').focus();});});
  lb.addEventListener('click',function(e){var a=e.target.getAttribute('data-a');if(a==='prev')view(idx-1);else if(a==='next')view(idx+1);else if(a==='close'||e.target===lb)close();});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();if(e.key==='ArrowRight')view(idx+1);if(e.key==='ArrowLeft')view(idx-1);
    if(e.key==='Tab'){var b=[].slice.call(lb.querySelectorAll('button')),n=b.indexOf(document.activeElement);e.preventDefault();b[(n+(e.shiftKey?-1:1)+b.length)%b.length].focus();}});
})();
