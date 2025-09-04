// Toggle mobile menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links a");

// Click hamburger → open/close menu
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Click on any nav link → toggle menu (only on mobile)
navItems.forEach(item => {
  item.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navLinks.classList.toggle("active");
    }
  });
});



  const track = document.querySelector(".slider-track");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");
  const items = document.querySelectorAll(".news-item");
  const itemWidth = items[0].offsetWidth + 20; // Including margin

  let position = 0;

  next.addEventListener("click", () => {
    position -= itemWidth;
    if (Math.abs(position) >= itemWidth * items.length) {
      position = 0;
    }
    track.style.transform = `translateX(${position}px)`;
  });

  prev.addEventListener("click", () => {
    if (position === 0) {
      position = -itemWidth * (items.length - 1);
    } else {
      position += itemWidth;
    }
    track.style.transform = `translateX(${position}px)`;
  });

