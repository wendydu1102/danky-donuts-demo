/**
 * script.js – Danky Donuts
 */

document.addEventListener('DOMContentLoaded', () => {
  initBannerMarquee();
  initHomeCarousel();
  initReviewsCarousel();
  initMenuModal();
  initHamburgerMenu();
});

/* ─── MARQUEE BANNER ─── */
function initBannerMarquee() {
  const track = document.getElementById('banner-track');
  if (!track) return;

  const text = 'DANKY DONUTS ';
  const dummy = document.createElement('span');
  dummy.className = 'banner-text';
  dummy.textContent = text;
  dummy.style.visibility = 'hidden';
  track.appendChild(dummy);
  const w = dummy.offsetWidth;
  track.removeChild(dummy);

  const reps = Math.ceil((window.innerWidth * 4) / w) || 30;
  const fullText = text.repeat(reps);

  for (let i = 0; i < 2; i++) {
    const s = document.createElement('span');
    s.className = 'banner-text';
    s.textContent = fullText;
    track.appendChild(s);
  }
}

/* ─── HOME PHOTO CAROUSEL ─── */
function initHomeCarousel() {
  const track = document.getElementById('home-carousel-track');
  if (!track) return;

  const items = Array.from(track.querySelectorAll('.carousel-item'));
  const prevBtn = document.getElementById('home-prev-btn');
  const nextBtn = document.getElementById('home-next-btn');
  let activeIdx = 1;

  function update() {
    items.forEach((el, i) => {
      el.classList.toggle('active', i === activeIdx);
    });
  }

  prevBtn.addEventListener('click', () => {
    activeIdx = activeIdx > 0 ? activeIdx - 1 : items.length - 1;
    update();
  });
  nextBtn.addEventListener('click', () => {
    activeIdx = activeIdx < items.length - 1 ? activeIdx + 1 : 0;
    update();
  });
  items.forEach((el, i) => {
    el.addEventListener('click', () => { activeIdx = i; update(); });
  });
}

/* ─── REVIEWS CAROUSEL ─── */
const REVIEWS = [
  {
    text: 'concept is genius and simple. Great donuts nice and fluffy tossed in a glaze of your choice. The owner is a native so i had to support, very down to earth and humble dude. The trailer is currently Mobil at a couple farmers markets and street fairs and many other local venues around town.',
    author: 'Ro N.'
  },
  {
    text: 'These donuts are absolutely incredible! The Fruity Pebz flavor blew my mind. Super fresh and the owner is so friendly. Will definitely be coming back every week!',
    author: 'Maria L.'
  },
  {
    text: 'Best donuts in San Diego, hands down. The Churro Swirl is a must-try. Love supporting a local small business. 10/10!',
    author: 'James T.'
  }
];

function initReviewsCarousel() {
  const textEl = document.getElementById('review-text');
  const authorEl = document.getElementById('review-author');
  const prevBtn = document.getElementById('review-prev-btn');
  const nextBtn = document.getElementById('review-next-btn');
  if (!textEl) return;

  let idx = 0;

  function update() {
    const r = REVIEWS[idx];
    textEl.textContent = r.text;
    authorEl.textContent = r.author;
  }

  prevBtn && prevBtn.addEventListener('click', () => {
    idx = idx > 0 ? idx - 1 : REVIEWS.length - 1;
    update();
  });
  nextBtn && nextBtn.addEventListener('click', () => {
    idx = idx < REVIEWS.length - 1 ? idx + 1 : 0;
    update();
  });
}

/* ─── HAMBURGER MENU ─── */
function initHamburgerMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}
const DONUT_DATA = {
  'churro-swirl': {
    name: 'CHURRO SWIRL',
    img: "menu-assets/CHURRO SWIRL.png",
    description: 'A cinnamon lover\'s dream. Our classic churro-style donut is twisted into a beautiful swirl, dusted with cinnamon sugar, and finished with a light glaze. Sweet, warm, and totally danky.',
    allergens: ['wheat', 'egg']
  },
  'chocolate': {
    name: 'CHOCOLATE',
    img: "menu-assets/CHOCOLATE.png",
    description: 'Rich, indulgent, and deeply satisfying. This donut is loaded with a decadent chocolate glaze and topped with crunchy chocolate pieces. Pure chocolate bliss in every bite.',
    allergens: ['wheat', 'egg']
  },
  'vanilla-glaze': {
    name: 'VANILLA GLAZE',
    img: "menu-assets/VANILLA GLAZE.png",
    description: 'The classic done right. A perfectly fluffy ring donut coated in a smooth, sweet vanilla glaze with elegant white drizzle lines. Simple, beautiful, delicious.',
    allergens: ['wheat', 'egg']
  },
  'tootsie-roll': {
    name: 'TOOTSIE ROLL',
    img: "menu-assets/TOOTSIE ROLL.png",
    description: 'Inspired by the iconic candy. This rich chocolate donut is packed with tootsie roll flavor – fudgy, sweet, and impossible to resist. A nostalgic treat with a danky twist.',
    allergens: ['wheat', 'egg']
  },
  'cookies-n-creme': {
    name: "COOKIES N' CREME",
    img: "menu-assets/COOKIES N' CREME.png",
    description: 'Your favorite cookie sandwich becomes a donut. Coated in a dark cookies and cream glaze and topped generously with crushed Oreo pieces. Iconic flavor, danky style.',
    allergens: ['wheat', 'egg']
  },
  'mixed-berry': {
    name: 'MIXED BERRY',
    img: "menu-assets/MIXED BERRY.png",
    description: 'Bursting with fresh berry goodness. This vibrant donut is topped with real mixed berries – blueberries, raspberries, and more – on a luscious berry-tinted glaze. Fresh and fruity!',
    allergens: ['wheat', 'egg']
  },
  'fruity-pebz': {
    name: 'FRUITY PEBZ',
    img: "menu-assets/FRUITY PEBZ.png",
    description: 'A classic cereal turned into a donut. This fluffy donut is coated in vanilla icing and lots of fruity pebblez. Super danky.',
    allergens: ['wheat', 'egg']
  },
  'vanilla-wafer': {
    name: 'VANILLA WAFER',
    img: "menu-assets/VANILLA WAFER.png",
    description: 'Smooth vanilla glaze meets the satisfying crunch of crushed vanilla wafers. This golden donut delivers that perfect combo of soft and crunchy in every single bite.',
    allergens: ['wheat', 'egg']
  },
  'choc-chips-nuts': {
    name: "CHOCOLATE CHIPS N' NUTS",
    img: "menu-assets/CHOCOLATE CHIPS N' NUTS.png",
    description: 'Our dankiest creation. A chocolate-glazed donut packed with chocolate chips and topped with a generous layer of crunchy mixed nuts. Bold, decadent, unforgettable.',
    allergens: ['wheat', 'egg']
  }
};

// Allergen SVGs
const ALLERGEN_ICONS = {
  wheat: `<img src="pink-doodles-assets/menu/Wheat.png" alt="Wheat" style="width: 24px; height: 24px; object-fit: contain;" />`,
  egg: `<img src="pink-doodles-assets/menu/Egg.png" alt="Egg" style="width: 24px; height: 24px; object-fit: contain;" />`
};

function initMenuModal() {
  const overlay = document.getElementById('donut-modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!overlay) return;

  document.querySelectorAll('.menu-donut-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = item.dataset.id;
      const data = DONUT_DATA[id];
      if (!data) return;

      document.getElementById('popup-name').textContent = data.name;
      document.getElementById('popup-description').textContent = data.description;
      document.getElementById('popup-donut-img').src = data.img;
      document.getElementById('popup-donut-img').alt = data.name;

      const allergensEl = document.getElementById('popup-allergens');
      allergensEl.innerHTML = '';
      data.allergens.forEach(a => {
        const div = document.createElement('div');
        div.className = 'allergen-item';
        div.innerHTML = `${ALLERGEN_ICONS[a]}<span>${a.charAt(0).toUpperCase() + a.slice(1)}</span>`;
        allergensEl.appendChild(div);
      });

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn && closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}
