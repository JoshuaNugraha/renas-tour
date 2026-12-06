/* ==========================================================================
   RENAS TOUR — Shared Header, Footer, and Floating WhatsApp Button
   ========================================================================== */

(function initRenasLayout() {
  const currentPage = document.body.dataset.page || 'home';

  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'tours', label: 'Tours', href: 'tours.html' },
    { id: 'gallery', label: 'Gallery', href: 'gallery.html' },
    { id: 'company', label: 'Company Profile', href: 'company-profile.html' }
  ];

  // 1. Render Header
  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    headerMount.className = 'site-header';
    headerMount.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand-link" aria-label="Renas Tour Home">
          <img src="assets/logo.jpg" alt="Logo Renas Tour" class="brand-logo" />
          <div>
            <span class="brand-name">Renas Tour</span>
            <span class="brand-tagline">Explore Asia Together</span>
          </div>
        </a>

        <nav class="main-nav" id="main-nav" aria-label="Navigasi Utama">
          ${navItems
            .map(
              (item) =>
                `<a href="${item.href}" class="nav-link ${currentPage === item.id ? 'active' : ''}">${item.label}</a>`
            )
            .join('')}
        </nav>

        <div class="header-actions">
          <a href="tours.html" class="btn btn-primary">Cari Paket Tour</a>
          <button class="nav-toggle" id="nav-toggle" aria-label="Buka menu navigasi" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    `;

    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    window.addEventListener('scroll', () => {
      headerMount.classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  // 2. Render Footer
  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.className = 'site-footer';
    footerMount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="assets/logo.jpg" alt="Logo Renas Tour" />
            <p>
              Renas Tour menghadirkan perjalanan luar negeri yang terencana rapi, hangat, dan berkesan menuju destinasi pilihan di Asia Tenggara.
            </p>
            <div class="social-row">
              <a href="https://instagram.com" target="_blank" rel="noopener" class="social-icon" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="2" width="20" height="20" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.5" cy="6.5" r="1"></circle>
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener" class="social-icon" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener" class="social-icon" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Navigasi</h4>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="tours.html">Paket Tour</a></li>
              <li><a href="gallery.html">Gallery Perjalanan</a></li>
              <li><a href="company-profile.html">Company Profile</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-title">Destinasi Populer</h4>
            <ul class="footer-links">
              <li><a href="tours.html?cat=Singapore">Singapore</a></li>
              <li><a href="tours.html?cat=Thailand">Thailand</a></li>
              <li><a href="tours.html?cat=Vietnam">Vietnam</a></li>
              <li><a href="tour-detail.html">Singapore Iconic 4H3M</a></li>
            </ul>
          </div>

          <div>
            <h4 class="footer-title">Hubungi Kami</h4>
            <ul class="footer-contact">
              <li>Jl. Jenderal Sudirman Kav. 45, Jakarta Selatan 12930</li>
              <li>+62 812-8800-9911 (WhatsApp)</li>
              <li>halo@renastour.id</li>
              <li>Senin – Sabtu, 09.00 – 18.00 WIB</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; 2026 Renas Tour. Hak cipta dilindungi.</span>
          <span>Perjalanan Nyaman ke Singapura, Thailand &amp; Vietnam</span>
        </div>
      </div>
    `;
  }

  // 3. Inject Floating WhatsApp Button on every page
  const waBtn = document.createElement('a');
  waBtn.href = 'https://wa.me/6281288009911?text=Halo%20Renas%20Tour%2C%20saya%20ingin%20konsultasi%20paket%20tour.';
  waBtn.target = '_blank';
  waBtn.rel = 'noopener';
  waBtn.className = 'wa-float';
  waBtn.setAttribute('aria-label', 'Chat WhatsApp Renas Tour');
  waBtn.title = 'Chat via WhatsApp';
  waBtn.innerHTML = `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16.01 3C8.83 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.72A12.95 12.95 0 0 0 16.01 29C23.18 29 29 23.18 29 16S23.18 3 16.01 3zm0 23.62c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.96 1.02 1.06-3.86-.27-.43A10.58 10.58 0 0 1 5.38 16c0-5.86 4.77-10.63 10.63-10.63 5.86 0 10.63 4.77 10.63 10.63 0 5.86-4.77 10.62-10.63 10.62zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/>
    </svg>
  `;
  document.body.appendChild(waBtn);
})();
