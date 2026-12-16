/* Los Angeles Sign Company mockup: menu, cart, forms, scroll reveal (all pages). */
(function(){
    var $=function(s,c){return (c||document).querySelector(s);};
    var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
    var cents=function(n){return '$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});};

    // nav
    var nav=$('.nav');
    var openM=function(){nav.classList.add('open');document.body.style.overflow='hidden';};
    var closeM=function(){nav.classList.remove('open');document.body.style.overflow='';};
    $('.burger').addEventListener('click',openM);
    $('.mpanel .close').addEventListener('click',closeM);
    $$('.mpanel a').forEach(function(a){a.addEventListener('click',closeM);});
    window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>8);},{passive:true});
    // close mega menu after a pick
    $$('.mega a').forEach(function(a){a.addEventListener('click',function(){document.activeElement.blur();});});

    var toast=function(t){var el=$('#toast');$('#toast-t').textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('show');},2600);};

    // shop filters
    var setFilter=function(f){
      $$('.filter').forEach(function(b){b.classList.toggle('on',b.dataset.f===f);});
      $$('.pcard').forEach(function(c){c.hidden=!(f==='all'||c.dataset.cat.split(' ').indexOf(f)>-1);});
    };
    $$('.filter').forEach(function(b){b.addEventListener('click',function(){setFilter(b.dataset.f);});});
    $$('.chip[data-f]').forEach(function(c){c.addEventListener('click',function(){setFilter(c.dataset.f);});});

    // ---------- cart ----------
    var cart=[];
    var body=document.body;
    var openCart=function(){body.classList.add('cart-open');};
    var closeCart=function(){body.classList.remove('cart-open');};
    $('.cart-btn').addEventListener('click',openCart);
    $('#cart-close').addEventListener('click',closeCart);
    $('#scrim').addEventListener('click',closeCart);
    $('#addon-link').addEventListener('click',closeCart);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeCart();closeM();}});
    var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;');};
    var renderCart=function(){
      var box=$('#cart-items');
      if(!cart.length){box.innerHTML='<p class="empty">Your cart is empty. Build your sign letters to get started.</p>';}
      else{box.innerHTML=cart.map(function(it,i){
        return '<div class="citem"><div class="thumb"><span style="font-family:'+it.font.replace(/"/g,'')+';font-weight:'+it.weight+';background-image:'+it.bg+';-webkit-background-clip:text;background-clip:text;color:transparent;font-size:'+Math.max(9,Math.min(15,70/Math.max(4,it.text.length)))+'px">'+esc(it.text)+'</span></div><div><strong>Flat cut letters: “'+esc(it.text)+'”</strong><span>'+it.spec+'</span>'+(it.install?'<span>+ Installation quote requested</span>':'')+'<button type="button" data-rm="'+i+'">Remove</button></div><b>'+cents(it.total)+'</b></div>';
      }).join('');}
      var sub=cart.reduce(function(t,i){return t+i.total;},0);
      $('#cart-sub').textContent=cents(sub);
      var c=$('#cart-count');c.textContent=cart.length;c.classList.add('bump');setTimeout(function(){c.classList.remove('bump');},250);
      $$('[data-rm]').forEach(function(b){b.addEventListener('click',function(){cart.splice(+b.dataset.rm,1);renderCart();});});
    };
    $('#checkout').addEventListener('click',function(){toast(cart.length?'Checkout opens the secure payment page at launch.':'Your cart is empty.');});

    window.LASC={addToCart:function(it){cart.push(it);renderCart();openCart();},toast:toast};
    // ---------- forms ----------
    var fileLabel=function(inp,lbl,def){inp.addEventListener('change',function(){var n=inp.files.length;lbl.textContent=n?(n+' file'+(n>1?'s':'')+' added'):def;});};
    if($('#i-photos'))fileLabel($('#i-photos'),$('#drop-t'),'Add photos of the wall');
    if($('#q-file'))fileLabel($('#q-file'),$('#qdrop-t'),'Upload your logo or photos');
    [['#install-form','#install-card'],['#quote-form','#quote-card']].forEach(function(p){
      if($(p[0]))$(p[0]).addEventListener('submit',function(e){e.preventDefault();$(p[1]).classList.add('done');});
    });

    // reviews: show the first lines, full text on request
    $$('.rev').forEach(function(r){var q=r.querySelector('blockquote');if(!q)return;
      var b=document.createElement('button');b.type='button';b.className='more';b.textContent='Read full review';
      q.parentNode.insertBefore(b,q.nextSibling);
      b.addEventListener('click',function(){var o=r.classList.toggle('open');b.textContent=o?'Show less':'Read full review';});
      if(q.scrollHeight<=q.clientHeight+2)b.hidden=true;});

    // ---------- reveal ----------
    var groups=['.cm','.cred','.case','.prod','.svc-item','.pf','.stat','.rev','.city','.factor','.faq details','.form-card'];
    groups.forEach(function(sel){$$(sel).forEach(function(el,i){el.classList.add('reveal');if(i%4)el.classList.add('d'+(i%4));});});
    var els=$$('.reveal');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});return;}
    var io=new IntersectionObserver(function(entries){entries.forEach(function(e){
      if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);
        setTimeout(function(){t.classList.remove('reveal','d1','d2','d3');},1200);}
    });},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){io.observe(e);});
})();
