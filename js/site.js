// Unmarked Ministries, Inc. — shared header + footer behavior for every page.
(function(){
  var btn=document.querySelector('.site-header .menu-btn'),links=document.getElementById('nav-links');
  if(btn&&links){
    btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');});
    links.addEventListener('click',function(e){if(e.target.closest('a')){links.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}});
  }
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
})();
