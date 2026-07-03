const images = document.querySelectorAll(".gallery img");

const lightbox = document.querySelector(".lightbox");

const lightboxImage = document.querySelector(".lightbox-image");

const closeBtn = document.querySelector(".close");

let currentImage = 0;

images.forEach((image,index)=>{

    image.addEventListener("click",()=>{

        currentImage=index;

        lightbox.style.display="flex";

        lightboxImage.src=image.src;

    });

});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

// Next Image
nextBtn.addEventListener("click", () => {
    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    lightboxImage.src = images[currentImage].src;
});

// Previous Image
prevBtn.addEventListener("click", () => {
    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    lightboxImage.src = images[currentImage].src;
});
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        lightbox.style.display = "none";

    }

});
// Filter Buttons

const filterButtons = document.querySelectorAll(".buttons button");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active Button Change
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        images.forEach(image => {

            if (
                filter === "all" ||
                image.dataset.category === filter
            ) {

                image.style.display = "block";

            } else {

                image.style.display = "none";

            }

        });

    });

});