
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

