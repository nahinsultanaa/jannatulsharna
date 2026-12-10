const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    mainNav.classList.toggle('is-open', !open);
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
}
const heroVideo = document.getElementById('heroVideo');
const videoToggle = document.getElementById('videoToggle');
if (heroVideo && videoToggle) {
  videoToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
      heroVideo.play();
      videoToggle.textContent = 'Ⅱ';
      videoToggle.setAttribute('aria-label', 'Pause hero video');
      videoToggle.setAttribute('aria-pressed', 'false');
    } else {
      heroVideo.pause();
      videoToggle.textContent = '▶';
      videoToggle.setAttribute('aria-label', 'Play hero video');
      videoToggle.setAttribute('aria-pressed', 'true');
    }
  });
}
document.getElementById('year').textContent = new Date().getFullYear();

const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(inquiryForm);
    const name = String(data.get('name') || '').trim();
    const brand = String(data.get('brand') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = encodeURIComponent(`Collaboration enquiry — ${brand || name}`);
    const body = encodeURIComponent(`Name: ${name}\nBrand / company: ${brand || 'Not specified'}\nEmail: ${email}\n\nProject details:\n${message}`);
    window.location.href = `mailto:jannatulsharna393@gmail.com?subject=${subject}&body=${body}`;
  });
}
