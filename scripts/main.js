const images = [
    "https://picsum.photos",
    "https://picsum.photos",
    "https://picsum.photos"
];
let currentIndex = 0;

const imgElement = document.getElementById('gallery-img');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');

if (imgElement && prevButton && nextButton) {
    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
        imgElement.src = images[currentIndex];
    });

    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
        imgElement.src = images[currentIndex];
    });
}
