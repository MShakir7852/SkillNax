const slides = document.querySelectorAll(".carousel");
const container = document.querySelector(".project");

let index = 0;

// move function
function showSlide(i) {
    container.style.transform = `translateX(-${i * 100}%)`;
}

// next
function nextSlide() {
    index++;
    if (index >= slides.length) {
        index = 0;
    }
    showSlide(index);
}

// prev
function prevSlide() {
    index--;
    if (index < 0) {
        index = slides.length - 1;
    }
    showSlide(index);
}

// auto slider
let auto = setInterval(nextSlide, 3000);

// init
showSlide(index);