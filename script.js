// القائمة المتحركة للموبايل
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  // إغلاق القائمة عند الضغط على رابط
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });
}

// تأثير ظهور البطاقات عند التمرير
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeUp 0.5s ease ${i * 0.08}s forwards`;
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.car-card, .brand-item').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// إضافة أنيميشن fadeUp إذا لم تكن موجودة
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @media (max-width: 768px) {
    .nav-links.open {
      display: flex;
      flex-direction: column;
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      background: var(--bg-dark);
      padding: 1.5rem;
      gap: 1rem;
      border-bottom: 1px solid var(--border);
    }
  }
`;
document.head.appendChild(style);
