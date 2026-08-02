const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if (filter === "all") {

                item.style.display = "block";

            } else {

                item.style.display = item.classList.contains(filter)
                    ? "block"
                    : "none";

            }

        });

    });

});
const galleryItems = document.querySelectorAll(".gallery-item img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close-lightbox");

galleryItems.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.classList.add("active");

lightboxImg.src=img.src;

});

});

closeBtn.addEventListener("click",()=>{

lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

});
const range = document.getElementById("compareRange");

const before = document.querySelector(".before-img-box");

const line = document.querySelector(".compare-line");

range.addEventListener("input",()=>{

before.style.width = range.value + "%";

line.style.left = range.value + "%";

});