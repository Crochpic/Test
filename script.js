const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('mainNav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

const values = document.querySelectorAll('.value');

const animateCounter = (element) => {
  const target = Number(element.dataset.target);
  let current = 0;
  const step = Math.max(1, Math.floor(target / 40));

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = String(current);
  }, 20);
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.55 }
);

values.forEach((value) => observer.observe(value));

const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('email');
const formMessage = document.getElementById('formMessage');

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = `Merci ${emailInput.value} ! Tu es bien inscrit à la newsletter foot.`;
  newsletterForm.reset();
});
