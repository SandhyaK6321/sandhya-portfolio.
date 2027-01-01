
// Mobile navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Close navigation after selecting a section

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
    });

});

// Automatically update the year

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("Welcome to Sandhya's Portfolio!");
