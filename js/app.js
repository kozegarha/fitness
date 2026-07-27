window.addEventListener("load",()=>{

const preloader=document.getElementById("preloader");

preloader.style.opacity="0";

setTimeout(()=>{

preloader.style.display="none";

},800);

});
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

backToTop.classList.add("show");

}else{

backToTop.classList.remove("show");

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});new Typed("#typed", {

    strings: [

        "مربی تخصصی بدنسازی",

        "مربی تغذیه",

        "کوچ آنلاین",

        "Body Transformation Coach"

    ],

    typeSpeed: 70,

    backSpeed: 40,

    backDelay: 1800,

    loop: true

});