// Animate section labels on scroll into view
const labels = document.querySelectorAll('.section-label');
const labelObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.3 });
labels.forEach(el => labelObserver.observe(el));

// "See more" for project descriptions that do not fit
const projects = document.querySelector('#projects');
document.querySelectorAll('.project-desc').forEach(desc => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'see-more';
  desc.after(btn);
  const update = () => {
    const open = projects.classList.contains('open');
    btn.hidden = false;   // reserve its space before measuring
    const clipped = !open && desc.scrollHeight > desc.clientHeight + 1;
    desc.classList.toggle('clipped', clipped);
    btn.hidden = !open && !clipped;
    btn.textContent = open ? 'See less' : '… see more';
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => {
    projects.classList.toggle('open');
    projects.querySelector('.fit').scrollTop = 0;
    document.querySelectorAll('.see-more').forEach(b => b.dispatchEvent(new Event('refresh')));
  });
  btn.addEventListener('refresh', update);
  new ResizeObserver(update).observe(projects);
  update();
});

// Light / dark toggle
const themeBtn = document.querySelector('.theme-toggle');
const labelTheme = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  themeBtn.title = 'Switch to ' + next + ' mode';
};
themeBtn.addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  labelTheme();
});
labelTheme();
