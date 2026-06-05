/* ===== Muhammad Imran Qureshi — Portfolio interactions ===== */
(function(){
  'use strict';

  /* ---- Nav scroll state + progress bar ---- */
  var nav = document.querySelector('.nav');
  var prog = document.querySelector('.progress');
  function onScroll(){
    var y = window.scrollY || document.documentElement.scrollTop;
    if(nav) nav.classList.toggle('solid', y > 40);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if(prog) prog.style.width = (h>0 ? (y/h*100) : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---- Mobile menu ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var links = document.querySelector('.nav-links');
  if(menuBtn){
    menuBtn.addEventListener('click', function(){ links.classList.toggle('show'); });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ links.classList.remove('show'); });
    });
  }

  /* ---- Reveal on scroll ---- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        // animate skill bars within
        e.target.querySelectorAll('.bar-fill[data-w]').forEach(function(b){
          b.style.width = b.getAttribute('data-w') + '%';
        });
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* ---- Animated counters ---- */
  function animateCount(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = (el.getAttribute('data-dec')==='1');
    var dur = 1500, start = null;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts-start)/dur, 1);
      var eased = 1 - Math.pow(1-p, 3);
      var val = target * eased;
      el.textContent = dec ? val.toFixed(1) : Math.round(val);
      if(p<1) requestAnimationFrame(step);
      else el.textContent = dec ? target.toFixed(1) : target;
    }
    requestAnimationFrame(step);
  }
  var statsIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ animateCount(e.target); statsIO.unobserve(e.target); }
    });
  }, {threshold:0.5});
  document.querySelectorAll('[data-count]').forEach(function(el){ statsIO.observe(el); });

  /* ---- Piston engine animation (canvas-free, JS driven) ---- */
  var rig = document.querySelector('.piston-rig');
  if(rig && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var pistons = [].slice.call(rig.querySelectorAll('.cyl'));
    var sparks  = [].slice.call(rig.querySelectorAll('.spark'));
    var phase = [0, 2.1, 4.2];
    var t = 0;
    function tick(){
      t += 0.05;
      pistons.forEach(function(cyl, i){
        var a = t + phase[i];
        var offset = (Math.sin(a) * 0.5 + 0.5); // 0..1
        var piston = cyl.querySelector('.piston');
        var spark = sparks[i];
        if(piston) piston.style.transform = 'translateY(' + (-offset*78) + 'px)';
        // spark fires near top of stroke
        if(spark){
          var top = Math.sin(a);
          spark.style.opacity = (top > 0.92) ? (top-0.92)/0.08 : 0;
        }
      });
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ---- Lightbox ---- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb ? lb.querySelector('img') : null;
  var lbCap = lb ? lb.querySelector('.lb-cap') : null;
  function openLB(src, cap){
    if(!lb) return;
    lbImg.src = src; lbCap.textContent = cap || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLB(){
    if(!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-full]').forEach(function(el){
    el.addEventListener('click', function(){
      openLB(el.getAttribute('data-full'), el.getAttribute('data-cap'));
    });
  });
  if(lb){
    lb.addEventListener('click', function(e){
      if(e.target === lb || e.target.closest('.lb-close')) closeLB();
    });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeLB(); });
  }

  /* ---- Contact form (mailto fallback, no backend) ---- */
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var data = new FormData(form);
      var subj = encodeURIComponent('Portfolio enquiry from ' + (data.get('name')||''));
      var body = encodeURIComponent(
        'Name: ' + (data.get('name')||'') + '\n' +
        'Email: ' + (data.get('email')||'') + '\n\n' +
        (data.get('message')||'')
      );
      window.location.href = 'mailto:waizimran75@hotmail.com?subject=' + subj + '&body=' + body;
      var btn = form.querySelector('button');
      if(btn){ var o = btn.textContent; btn.textContent = 'Opening mail…'; setTimeout(function(){ btn.textContent=o; }, 2500); }
    });
  }

  /* ---- Subtle parallax on hero gears ---- */
  var hg = document.querySelector('.hero-gears');
  if(hg && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    window.addEventListener('scroll', function(){
      var y = window.scrollY;
      hg.style.transform = 'translateY(' + (y*0.12) + 'px)';
    }, {passive:true});
  }
})();
