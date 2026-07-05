const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !navToggle.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// Day chip interaction in dashboard preview
document.querySelectorAll('.day-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.day-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// Sidebar nav interaction in dashboard preview
document.querySelectorAll('.d-nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.d-nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});