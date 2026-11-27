
/* Gallery filters */

const filterButtons = document.querySelectorAll(".filter");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }

        });

    });

});


/* Image lightbox */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeButton = document.querySelector(".lightbox-close");

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const image = item.querySelector("img");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("show");

    });

});


/* Close lightbox */

closeButton.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});


/* Close with Escape key */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

});
