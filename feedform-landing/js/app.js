const form = document.getElementById('feedbackForm');
const status = document.getElementById('formStatus');
const year = document.getElementById('year');

year.textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = Object.fromEntries(new FormData(form).entries());
  status.textContent = 'Sending...';
  status.style.color = '#7c5cfc';

  setTimeout(() => {
    status.textContent = `Thanks, ${formData.name || 'friend'}! Your note is queued for review.`;
    status.style.color = '#5de4c7';
    form.reset();
  }, 900);
});
