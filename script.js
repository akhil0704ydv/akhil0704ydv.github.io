const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('open', !isOpen);
    document.body.classList.toggle('spatial-menu-open', !isOpen);
    if (!isOpen) {
      const firstLink = navigation.querySelector('a');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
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


// Public GitHub repository details. Static cards remain useful if the API is unavailable.
document.querySelectorAll('[data-github-repo]').forEach(async (card) => {
  const repoName = card.dataset.githubRepo;
  const stars = card.querySelector('.repo-stars');
  const language = card.querySelector('.repo-language');
  try {
    const response = await fetch('https://api.github.com/repos/akhil0704ydv/' + encodeURIComponent(repoName), {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) throw new Error('GitHub API unavailable');
    const data = await response.json();
    if (stars) stars.textContent = '★ ' + data.stargazers_count + ' stars';
    if (language) language.textContent = data.language || 'Multiple languages';
  } catch {
    if (stars) stars.textContent = '★ Public repository';
  }
});


// Check the same-origin Study Shelf page and read its current tool count.
(async function checkStudyShelfConnection(){
  const state=document.getElementById('study-live-state');
  const count=document.getElementById('study-tool-count');
  const note=document.getElementById('study-live-note');
  if(!state||!count||!note)return;
  try{
    const response=await fetch('/study-self-/',{cache:'no-store',headers:{Accept:'text/html'}});
    if(!response.ok)throw new Error('Study Shelf page unavailable');
    const page=await response.text();
    const doc=new DOMParser().parseFromString(page,'text/html');
    const toolLabel=doc.querySelector('#ssBtnAllTools span');
    const match=toolLabel&&toolLabel.textContent.match(/(\d+)/);
    if(match)count.textContent=match[1];
    state.textContent='ONLINE';
    note.textContent='Live check successful · Study Shelf is reachable.';
  }catch(error){
    state.textContent='UNAVAILABLE';
    note.textContent='Live check could not connect right now. You can still open Study Shelf directly.';
  }
})();


// Spatial archive navigation: keep the original section anchors and add
// predictable keyboard, focus, and touch behaviour to the full-screen node field.
document.body.classList.add('spatial-navigation-enabled');
if (menuButton && navigation) {
  menuButton.setAttribute('aria-haspopup', 'true');
  menuButton.setAttribute('aria-controls', 'spatial-navigation');
  navigation.id = 'spatial-navigation';
  navigation.setAttribute('aria-label', 'Explore portfolio sections');
  const closeSpatialNavigation = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
    document.body.classList.remove('spatial-menu-open');
  };
  const openSpatialNavigation = () => {
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    navigation.classList.add('open');
    document.body.classList.add('spatial-menu-open');
    const firstLink = navigation.querySelector('a');
    if (firstLink) firstLink.focus({ preventScroll: true });
  };
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeSpatialNavigation);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeSpatialNavigation();
      menuButton.focus({ preventScroll: true });
    }
  });
  navigation.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const links = [...navigation.querySelectorAll('a')];
    if (!links.length) return;
    const first = links[0];
    const last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
