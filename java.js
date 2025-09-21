// small interactivity: year + mobile nav toggle
document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');
navToggle && navToggle.addEventListener('click', () => {
  if (navList.style.display === 'flex' || navList.style.display === 'block') {
    navList.style.display = 'none';
  } else {
    navList.style.display = 'block';
    navList.style.flexDirection = 'column';
  }
});

// Optional: smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});
