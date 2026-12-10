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

const photoLightbox=document.getElementById('photoLightbox');
const photoLightboxImage=document.getElementById('photoLightboxImage');
if(photoLightbox&&photoLightboxImage){
 document.querySelectorAll('.photo-tile[data-full]').forEach(tile=>tile.addEventListener('click',()=>{photoLightboxImage.src=tile.dataset.full;photoLightboxImage.alt=tile.querySelector('img')?.alt||'Portfolio photograph';photoLightbox.classList.add('open');document.body.style.overflow='hidden';}));
 const closePhotoLightbox=()=>{photoLightbox.classList.remove('open');photoLightboxImage.removeAttribute('src');document.body.style.overflow='';};
 document.getElementById('closePhotoLightbox')?.addEventListener('click',closePhotoLightbox);
 photoLightbox.addEventListener('click',event=>{if(event.target===photoLightbox)closePhotoLightbox();});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')closePhotoLightbox();});
}


const themeToggle=document.getElementById('themeToggle');
if(themeToggle){
 const savedTheme=localStorage.getItem('jannatul-theme');
 const initialTheme=savedTheme||(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 const applyTheme=theme=>{
  document.body.dataset.theme=theme;
  const dark=theme==='dark';
  themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  themeToggle.setAttribute('title',dark?'Switch to light mode':'Switch to dark mode');
  themeToggle.innerHTML=dark?'<span class="theme-icon" aria-hidden="true">☀</span><span class="theme-label">Light mode</span>':'<span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Dark mode</span>';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#151a17':'#FFF5E9');
 };
 applyTheme(initialTheme);
 themeToggle.addEventListener('click',()=>{
  const next=document.body.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('jannatul-theme',next);
  applyTheme(next);
 });
}
