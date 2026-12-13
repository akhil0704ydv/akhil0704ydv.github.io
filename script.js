const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('open');
    });
  });
}


// Progressive reveal: content remains visible if motion APIs are unavailable.
const revealTargets = document.querySelectorAll('.content-section, .contact-panel, .project-card, .skill-item');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('reveal-ready');
  revealTargets.forEach((element) => element.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
}


// Gentle pointer parallax on larger screens; no motion required on touch devices.
const reactorVisual = document.querySelector('.hero-visual');
const reactorStage = document.querySelector('.reactor-stage');
if (reactorVisual && reactorStage && window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  reactorVisual.addEventListener('pointermove', (event) => {
    const bounds = reactorVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    reactorStage.style.setProperty('--reactor-tilt-x', (y * -5).toFixed(2) + 'deg');
    reactorStage.style.setProperty('--reactor-tilt-y', (x * 5).toFixed(2) + 'deg');
  });
  reactorVisual.addEventListener('pointerleave', () => {
    reactorStage.style.setProperty('--reactor-tilt-x', '0deg');
    reactorStage.style.setProperty('--reactor-tilt-y', '0deg');
  });
}
