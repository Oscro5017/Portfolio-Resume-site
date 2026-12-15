/* Website-only motion and indicators (index.html). Plain script, no libraries.
   Everything here is optional: without it the page is complete and readable. */
(function () {
  var doc = document;
  var app = doc.getElementById('app');
  if (!app) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var REVEAL = '.section h2, .case, .panel, .other, .contact-list';
  var firstRun = true;
  var io = null;
  var queued = false;
  var pill;

  /* Back-to-top button lives outside #app, so a language switch does not replace it. */
  var up = doc.createElement('a');
  up.className = 'to-top';
  up.href = '#top';
  up.innerHTML = '<span aria-hidden="true">↑</span>';
  doc.body.appendChild(up);

  function update() {
    queued = false;
    var y = window.pageYOffset;
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    up.classList.toggle('is-shown', y > window.innerHeight * 0.8);

    /* Active section: the last one whose top has passed the upper third of the screen. */
    var links = app.querySelectorAll('.nav a');
    var active = null;
    for (var i = 0; i < links.length; i++) {
      var sec = doc.getElementById(links[i].getAttribute('href').slice(1));
      if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.35) active = links[i];
    }
    if (max > 0 && y >= max - 2 && links.length) active = links[links.length - 1];
    for (var j = 0; j < links.length; j++) {
      if (links[j] === active) links[j].setAttribute('aria-current', 'true');
      else links[j].removeAttribute('aria-current');
    }
    if (!pill) return;
    pill.style.opacity = active ? '1' : '0';
    if (active) {
      pill.style.width = (active.offsetWidth - 20) + 'px';
      pill.style.transform = 'translate(' + (active.offsetLeft + 10) + 'px,' +
        (active.offsetTop + active.offsetHeight - 8) + 'px)';
    }
  }

  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  /* Runs after the first render and after each language re-render. */
  function setup() {
        var list = app.querySelector('.nav ul');
    if (!list) return;

    pill = doc.createElement('li');
    pill.className = 'nav-pill';
    pill.setAttribute('aria-hidden', 'true');
    list.appendChild(pill);

    up.setAttribute('aria-label', doc.documentElement.lang === 'en' ? 'Back to top' : 'กลับขึ้นด้านบน');

    /* Fade-up on first view only; a language switch must not replay it. */
    if (io) io.disconnect();
    if (!firstRun) app.classList.add('no-intro');
    if (firstRun && !still && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        var n = 0;
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.style.transitionDelay = Math.min(n++, 3) * 80 + 'ms';
          e.target.classList.add('is-in');
          io.unobserve(e.target);
          /* Drop the reveal classes afterwards so hover transitions behave normally. */
          window.setTimeout(function () {
            e.target.classList.remove('reveal', 'is-in');
            e.target.style.transitionDelay = '';
          }, 1000);
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      app.querySelectorAll(REVEAL).forEach(function (el) {
        el.classList.add('reveal');
        io.observe(el);
      });
    }
    firstRun = false;
    update();
  }

  new MutationObserver(setup).observe(app, { childList: true });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  setup();
})();
