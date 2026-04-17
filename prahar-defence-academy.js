// Mobile menu
function closeMobile(){
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (mobileMenu) mobileMenu.classList.remove('open');
  if (hamburger) hamburger.setAttribute('aria-expanded','false');
}

// Gallery lightbox
const galleryImages=[
{src:"https://images.unsplash.com/photo-1522163182402-834f871fd851?w=1200&fit=crop",label:"Rock Climbing"},
{src:"https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1200&fit=crop",label:"Horse Riding"},
{src:"https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200&fit=crop",label:"Obstacle Course"},
{src:"https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&fit=crop",label:"Classroom"},
{src:"https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&fit=crop",label:"Rappelling"},
{src:"https://images.unsplash.com/photo-1579187707643-35646d22b596?w=1200&fit=crop",label:"Parade & Drill"},
{src:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&fit=crop",label:"Physical Training"},
{src:"https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1200&fit=crop",label:"Group Study"},
{src:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&fit=crop",label:"Adventure Activities"},
{src:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&fit=crop",label:"Mock Tests"},
{src:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&fit=crop",label:"Library"},
{src:"https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&fit=crop",label:"Sports Facilities"}
];
let currentIdx=0;
function openLightbox(i){currentIdx=i;updateLightbox();document.getElementById('lightbox').classList.add('open')}
function closeLightbox(){document.getElementById('lightbox').classList.remove('open')}
function changeLightbox(d){currentIdx=(currentIdx+d+galleryImages.length)%galleryImages.length;updateLightbox()}
function updateLightbox(){
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  if (!lightboxImg || !lightboxCaption) return;
  lightboxImg.src = galleryImages[currentIdx].src;
  lightboxCaption.textContent = galleryImages[currentIdx].label;
}
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  lightbox.addEventListener('click', function(e){
    if (e.target === this) closeLightbox();
  });
}

// Form handling with mailto fallback
function handleForm(form,e){
e.preventDefault();
var fd=new FormData(form);
var name=fd.get('first_name')+(fd.get('last_name')?' '+fd.get('last_name'):'');
var email=fd.get('email')||'';
var phone=fd.get('phone')||'';
var msg=fd.get('message')||'';
var body='Name: '+name+'%0AEmail: '+email+'%0APhone: '+phone+'%0AMessage: '+msg;
window.open('mailto:info@praharacademy.com?subject=New Enquiry from '+encodeURIComponent(name)+'&body='+body);
alert('Thank you! Your enquiry has been sent.');
form.reset();
}
const heroForm = document.getElementById('heroForm');
const contactForm = document.getElementById('contactForm');
if (heroForm) {
  heroForm.addEventListener('submit', function(e){ handleForm(this, e); });
}
if (contactForm) {
  contactForm.addEventListener('submit', function(e){ handleForm(this, e); });
}

// Scroll fade-in animation
var observer=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:0.1});
document.querySelectorAll('.fade-in, .slide-left, .slide-right, .bounce-in').forEach(function(el){observer.observe(el)});

// Scroll to top functionality
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Image Carousel Auto-Rotation
let currentSlide = 0;
let slides, indicators, carouselInterval;

function initializeCarousel() {
  slides = document.querySelectorAll('.image-carousel .about-img');
  indicators = document.querySelectorAll('.carousel-indicator');
  
  if (slides.length > 0) {
    showSlide(0);
    // Start auto-rotation
    carouselInterval = setInterval(nextSlide, 4000);
  }
}

function showSlide(index) {
  if (!slides || !indicators) return;
  
  // Hide all slides and remove active class from indicators
  slides.forEach(slide => slide.classList.remove('active'));
  indicators.forEach(indicator => indicator.classList.remove('active'));
  
  // Show current slide and activate corresponding indicator
  slides[index].classList.add('active');
  if (indicators[index]) {
    indicators[index].classList.add('active');
  }
  
  currentSlide = index;
}

function nextSlide() {
  if (!slides) return;
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function goToSlide(index) {
  if (!slides) return;
  clearInterval(carouselInterval);
  showSlide(index);
  carouselInterval = setInterval(nextSlide, 4000);
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeCarousel);

// Gallery Auto-Scroll
let galleryScrollInterval;

function initializeGallery() {
  const gallerySlider = document.getElementById('gallerySlider');
  if (gallerySlider) {
    // Auto-scroll every 3 seconds
    galleryScrollInterval = setInterval(() => {
      autoScrollGallery();
    }, 3000);
  }
}

function scrollGallery(direction) {
  const gallerySlider = document.getElementById('gallerySlider');
  if (gallerySlider) {
    const scrollAmount = 320; // Item width + gap
    gallerySlider.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth'
    });
  }
}

function autoScrollGallery() {
  const gallerySlider = document.getElementById('gallerySlider');
  if (gallerySlider) {
    const scrollAmount = 320;
    const maxScroll = gallerySlider.scrollWidth - gallerySlider.clientWidth;
    
    if (gallerySlider.scrollLeft >= maxScroll - 10) {
      // Reset to beginning
      gallerySlider.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
    } else {
      gallerySlider.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }
}

// Pause auto-scroll on hover
document.addEventListener('DOMContentLoaded', function() {
  const galleryContainer = document.querySelector('.gallery-container');
  if (galleryContainer) {
    galleryContainer.addEventListener('mouseenter', () => {
      clearInterval(galleryScrollInterval);
    });
    
    galleryContainer.addEventListener('mouseleave', () => {
      galleryScrollInterval = setInterval(() => {
        autoScrollGallery();
      }, 3000);
    });
  }
  
  initializeGallery();
});

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
  var scrollTopBtn = document.querySelector('.scroll-top');
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

// Mobile menu toggle
function toggleMobileMenu() {
  var mobileMenu = document.getElementById('mobileMenu');
  mobileMenu.classList.toggle('open');
}