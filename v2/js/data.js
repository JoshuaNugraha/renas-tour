/* ==========================================================================
   RENAS TOUR v2 — Static Catalog Data (references ../assets/images)
   ========================================================================== */

const RENAS_TOURS = [
  {
    id: 'singapore-iconic-4d3n',
    clickable: true,
    title: 'Singapore Iconic Discovery 4H3M',
    category: 'Singapore',
    durationDays: 4,
    durationLabel: '4 Hari 3 Malam',
    countries: '1 Negara (Singapura)',
    airline: 'Singapore Airlines',
    price: 8900000,
    childPrice: 7200000,
    months: ['2026-12', '2027-01', '2027-02', '2027-03', '2027-06', '2027-07'],
    image: '../assets/images/singapore-hero.jpg',
    shortDesc: 'Marina Bay Sands, Gardens by the Bay, Jewel Changi, dan Sentosa Island dengan penerbangan langsung nyaman.'
  },
  {
    id: 'bangkok-pattaya-5d4n',
    clickable: false,
    title: 'Bangkok & Pattaya Golden Heritage 5H4M',
    category: 'Thailand',
    durationDays: 5,
    durationLabel: '5 Hari 4 Malam',
    countries: '1 Negara (Thailand)',
    airline: 'Thai Airways',
    price: 7450000,
    childPrice: 6200000,
    months: ['2027-01', '2027-02', '2027-04', '2027-05', '2027-08', '2027-10'],
    image: '../assets/images/thailand-hero.jpg',
    shortDesc: 'Menyusuri Chao Phraya menuju Wat Arun, belanja malam di Asiatique, serta wisata pantai hangat di Pattaya.'
  },
  {
    id: 'vietnam-halong-hanoi-5d4n',
    clickable: false,
    title: 'Hanoi & Ha Long Bay Cruise 5H4M',
    category: 'Vietnam',
    durationDays: 5,
    durationLabel: '5 Hari 4 Malam',
    countries: '1 Negara (Vietnam)',
    airline: 'Vietnam Airlines',
    price: 9600000,
    childPrice: 8100000,
    months: ['2027-02', '2027-03', '2027-04', '2027-09', '2027-11', '2027-12'],
    image: '../assets/images/vietnam-hero.jpg',
    shortDesc: 'Bermalam di kapal pesiar kayu menyusuri tebing kapur Ha Long Bay dan menikmati pesona kota tua Hanoi.'
  },
  {
    id: 'danang-hoian-4d3n',
    clickable: false,
    title: 'Da Nang Golden Bridge & Hoi An 4H3M',
    category: 'Vietnam',
    durationDays: 4,
    durationLabel: '4 Hari 3 Malam',
    countries: '1 Negara (Vietnam)',
    airline: 'Garuda Indonesia',
    price: 8350000,
    childPrice: 7000000,
    months: ['2027-03', '2027-05', '2027-06', '2027-07', '2027-10'],
    image: '../assets/images/vietnam-danang.jpg',
    shortDesc: 'Berjalan di atas jembatan tangan Ba Na Hills dan menikmati ribuan lampion malam di tepi sungai Hoi An.'
  },
  {
    id: 'phuket-phiphi-4d3n',
    clickable: false,
    title: 'Phuket & Phi Phi Island Escape 4H3M',
    category: 'Thailand',
    durationDays: 4,
    durationLabel: '4 Hari 3 Malam',
    countries: '1 Negara (Thailand)',
    airline: 'AirAsia / Thai Lion',
    price: 7900000,
    childPrice: 6600000,
    months: ['2027-01', '2027-03', '2027-06', '2027-07', '2027-11', '2027-12'],
    image: '../assets/images/thailand-island.jpg',
    shortDesc: 'Snorkeling di laguna toska Phi Phi Islands, matahari terbenam Promthep Cape, dan kuliner khas Phuket.'
  },
  {
    id: 'singapore-family-3d2n',
    clickable: false,
    title: 'Singapore Jewel & Sentosa Express 3H2M',
    category: 'Singapore',
    durationDays: 3,
    durationLabel: '3 Hari 2 Malam',
    countries: '1 Negara (Singapura)',
    airline: 'Garuda Indonesia',
    price: 6850000,
    childPrice: 5750000,
    months: ['2026-12', '2027-02', '2027-04', '2027-08', '2027-09', '2027-12'],
    image: '../assets/images/singapore-jewel.jpg',
    shortDesc: 'Liburan akhir pekan yang ringkas namun santai untuk keluarga: Jewel Changi, Universal Studios, dan Orchard.'
  }
];

function formatIDR(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

function showToast(message) {
  let toast = document.getElementById('v2-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'v2-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__v2ToastTimer);
  window.__v2ToastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
