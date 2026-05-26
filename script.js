document.addEventListener('DOMContentLoaded', function () {
  var cta = document.querySelector('a[href="#projetos"]');
  if (cta) {
    cta.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector('#projetos');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  var revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('reveal--visible');
    });
  }
});
