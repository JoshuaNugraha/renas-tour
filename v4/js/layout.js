/* ==========================================================================
   RENAS TOUR v4 — Shared Botanical Header, Emerald Footer & WhatsApp Float
   ========================================================================== */

(function initV4Layout() {
  const page = document.body.dataset.page || 'home';

  const navItems = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'tours', label: 'Tours', href: 'tours.html' },
    { id: 'gallery', label: 'Gallery', href: 'gallery.html' },
    { id: 'company', label: 'Company Profile', href: 'company-profile.html' }
  ];

  // 1. Header
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'v4-header';
    header.innerHTML = `
      <div class="container v4-header-inner">
        <a href="index.html" class="v4-brand" aria-label="Renas Tour Home">
          <img src="../assets/logo.jpg" alt="Logo Renas Tour" />
          <span class="v4-brand-title">Renas Tour</span>
        </a>

        <nav class="v4-nav" id="v4-nav" aria-label="Navigasi Utama">
          ${navItems
            .map(
              (item) =>
                `<a href="${item.href}" class="v4-nav-link ${page === item.id ? 'active' : ''}">${item.label}</a>`
            )
            .join('')}
        </nav>

        <div style="display: flex; align-items: center; gap: 10px;">
          <a href="tours.html" class="btn btn-terracotta v4-header-cta" style="padding: 10px 22px;">Pilih Tour</a>
          <button type="button" class="v4-menu-toggle" id="v4-menu-btn" aria-label="Buka menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="4" y1="7" x2="20" y2="7"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="17" x2="20" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>
    `;

    const nav = document.getElementById('v4-nav');
    const btn = document.getElementById('v4-menu-btn');
    if (btn && nav) btn.addEventListener('click', () => nav.classList.toggle('open'));

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 18);
    });
  }

  // 2. Shared Botanical Emerald Footer
  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'v4-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="v4-footer-grid">
          <div>
            <img src="../assets/logo.jpg" alt="Logo Renas Tour" />
            <p style="font-size: 0.92rem; color: rgba(246,243,236,0.68); max-width: 300px;">
              Renas Tour mengajak Anda menikmati sisi paling hangat dan berkesan dari Singapura, Thailand, dan Vietnam dalam perjalanan yang santai serta terencana.
            </p>
          </div>

          <div>
            <h4>Navigasi</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="tours.html">Paket Tour</a></li>
              <li><a href="gallery.html">Gallery</a></li>
              <li><a href="company-profile.html">Company Profile</a></li>
            </ul>
          </div>

          <div>
            <h4>Destinasi</h4>
            <ul>
              <li><a href="tours.html?cat=Singapore">Singapore</a></li>
              <li><a href="tours.html?cat=Thailand">Thailand</a></li>
              <li><a href="tours.html?cat=Vietnam">Vietnam</a></li>
              <li><a href="tour-detail.html">Singapore Iconic 4H3M</a></li>
            </ul>
          </div>

          <div>
            <h4>Kantor Pusat</h4>
            <ul>
              <li>Jl. Jenderal Sudirman Kav. 45, Jakarta Selatan</li>
              <li>+62 812-8800-9911 (WhatsApp)</li>
              <li>halo@renastour.id</li>
              <li>Senin – Sabtu, 09.00 – 18.00 WIB</li>
            </ul>
          </div>
        </div>

        <div class="v4-footer-bot">
          <span>&copy; 2026 Renas Tour. Hak cipta dilindungi.</span>
          <span>Singapura &bull; Thailand &bull; Vietnam</span>
        </div>
      </div>
    `;
  }

  // 3. Floating WhatsApp Button (Every page, bottom-right)
  const wa = document.createElement('a');
  wa.href = 'https://wa.me/6281288009911?text=Halo%20Renas%20Tour%2C%20saya%20ingin%20konsultasi%20paket%20tour.';
  wa.target = '_blank';
  wa.rel = 'noopener';
  wa.className = 'wa-float';
  wa.setAttribute('aria-label', 'Chat WhatsApp Renas Tour');
  wa.title = 'Chat via WhatsApp';
  wa.innerHTML = `
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16.01 3C8.83 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.72A12.95 12.95 0 0 0 16.01 29C23.18 29 29 23.18 29 16S23.18 3 16.01 3zm0 23.62c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.96 1.02 1.06-3.86-.27-.43A10.58 10.58 0 0 1 5.38 16c0-5.86 4.77-10.63 10.63-10.63 5.86 0 10.63 4.77 10.63 10.63 0 5.86-4.77 10.62-10.63 10.62zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/>
    </svg>
  `;
  document.body.appendChild(wa);
})();
