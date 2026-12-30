// AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");

const portfolioImages = Array.from(
    document.querySelectorAll(
        ".image-marquee-group:not([aria-hidden='true']) .portfolio-image"
    )
);

let currentImageIndex = 0;

function showImage(index) {

    if (!portfolioImages.length) return;

    currentImageIndex =
        (index + portfolioImages.length) % portfolioImages.length;

    lightboxImage.src = portfolioImages[currentImageIndex].src;

    lightboxImage.alt = portfolioImages[currentImageIndex].alt;

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${portfolioImages.length}`;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeLightbox() {

    lightbox.classList.remove("active");

    lightboxImage.src = "";

    document.body.style.overflow = "";
}


// OPEN IMAGES

portfolioImages.forEach((image, index) => {

    image.addEventListener("click", () => {

        showImage(index);

    });

});


// LIGHTBOX BUTTONS

lightboxClose.addEventListener("click", closeLightbox);

lightboxNext.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});

lightboxPrev.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});


// CLOSE WHEN CLICKING OUTSIDE IMAGE

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// KEYBOARD CONTROLS

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        showImage(currentImageIndex + 1);

    }

    if (event.key === "ArrowLeft") {

        showImage(currentImageIndex - 1);

    }

});


// SP00KZ FOUR-POINT STAR CURSOR

const customCursor = document.querySelector(".custom-cursor");

if (customCursor && window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", (event) => {

        customCursor.style.left = `${event.clientX}px`;

        customCursor.style.top = `${event.clientY}px`;

    });

    const hoverElements = document.querySelectorAll(
        "a, button, .portfolio-image"
    );

    hoverElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {

            customCursor.classList.add("hovering");

        });

        element.addEventListener("mouseleave", () => {

            customCursor.classList.remove("hovering");

        });

    });

}