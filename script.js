const images = ["img (1).jpg", "img (2).jpg", "img (3).jpg"];
let currentIndex = 0;

const sliderImage = document.getElementById("sliderImage");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// Show next image
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    sliderImage.classList.add("opacity-0");
    setTimeout(() => {
        sliderImage.src = images[currentIndex];
        sliderImage.classList.remove("opacity-0");
    }, 300);
});

// Show previous image
prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    sliderImage.classList.add("opacity-0");
    setTimeout(() => {
        sliderImage.src = images[currentIndex];
        sliderImage.classList.remove("opacity-0");
    }, 300);
});
