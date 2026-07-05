(function(){
  const supported = ['es','pt','en'];

  function detectLang(){
    const saved = localStorage.getItem('site-lang');
    if(saved && supported.includes(saved)) return saved;
    const navLangs = navigator.languages || [navigator.language || 'es'];
    for(const l of navLangs){
      const code = l.toLowerCase().slice(0,2);
      if(code === 'pt') return 'pt';
      if(code === 'en') return 'en';
      if(code === 'es') return 'es';
    }
    return 'es';
  }

  function applyLang(lang){
    const dict = translations[lang] || translations.es;
    document.documentElement.setAttribute('lang', lang);
    document.title = dict.meta_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if(metaDesc && dict.hero_text){
      metaDesc.setAttribute('content', dict.hero_text.replace(/<[^>]*>/g, ''));
    }
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      const key = el.getAttribute('data-i18n');
      if(dict[key] !== undefined){
        el.innerHTML = dict[key];
      }
    });
    document.querySelectorAll('.lang-switch button').forEach(function(btn){
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    localStorage.setItem('site-lang', lang);
  }

  document.addEventListener('DOMContentLoaded', function(){
    applyLang(detectLang());

    document.querySelectorAll('.lang-switch button').forEach(function(btn){
      btn.addEventListener('click', function(){
        applyLang(btn.getAttribute('data-lang'));
      });
    });

    // mobile nav toggle
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    function closeMenu(){
      links.classList.remove('open');
      toggle.classList.remove('open');
      document.documentElement.classList.remove('nav-open');
    }
    if(toggle && links){
      toggle.addEventListener('click', function(){
        const isOpen = links.classList.toggle('open');
        toggle.classList.toggle('open', isOpen);
        document.documentElement.classList.toggle('nav-open', isOpen);
      });
      links.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', closeMenu);
      });
      window.addEventListener('resize', function(){
        if(window.innerWidth > 900) closeMenu();
      });
    }

    // scroll reveal
    const revealEls = document.querySelectorAll('.reveal, .meridian-svg');
    const io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.2});
    revealEls.forEach(function(el){ io.observe(el); });
  });
})();
