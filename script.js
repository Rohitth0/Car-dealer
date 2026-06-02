const exploreButton = document.getElementById("explore-btn");

exploreButton.addEventListener("click", function() {

    document.getElementById("cars")
            .scrollIntoView({
                behavior: "smooth"
            });

});
const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});
const detailsButton =
document.querySelector(".details-btn");

const modal =
document.getElementById("car-modal");

const closeModal =
document.getElementById("close-modal");
detailsButton.addEventListener("click", function(){

    modal.style.display = "flex";

});
closeModal.addEventListener("click", function(){

    modal.style.display = "none";

});