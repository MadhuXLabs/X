// ================= SIDEBAR MOBILE TOGGLE =================
const sidebar = document.getElementById('sidebar');
const toggle = document.getElementById('menuToggle');
const backdrop = document.getElementById('backdrop');

toggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  backdrop.classList.toggle('show');
});

backdrop.addEventListener('click', () => {
  sidebar.classList.remove('open');
  backdrop.classList.remove('show');
});

// ================= ACTIVE NAV SWITCHING =================
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');

    // Close sidebar on mobile after nav click
    if (window.innerWidth <= 860) {
      sidebar.classList.remove('open');
      backdrop.classList.remove('show');
    }
  });
});

// ================= ANIMATE AC BARS ON LOAD =================
window.addEventListener('load', () => {
  document.querySelectorAll('.ac-fill').forEach(el => {
    const w = el.style.width || '0%';
    el.style.width = '0%';
    setTimeout(() => {
      el.style.width = w;
    }, 200);
  });
});
