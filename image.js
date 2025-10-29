const images = document.querySelectorAll('.gallery img');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeBtn = document.querySelector('.close');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
let currentIndex = 0;
let visibleImages = Array.from(images);
// Filter buttons work
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-category');
    visibleImages = Array.from(images).filter(img => {
      const show = category === 'all' || img.dataset.category === category;
      img.style.display = show ? 'block' : 'none';
      return show;
    });
  });
});

// Open lightbox
images.forEach((img, index) => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
    currentIndex = visibleImages.indexOf(img);
  });
});

// Close lightbox
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Next / Prev buttons
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) ;
  lightboxImg.src = visibleImages[currentIndex].src;
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 ) % visibleImages.length;
  lightboxImg.src = visibleImages[currentIndex].src;
});
