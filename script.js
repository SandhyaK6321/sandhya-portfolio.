
// Mobile navigation menu

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
});

// Close menu after clicking a navigation link

document.querySelectorAll("#navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
    });
});

// Automatically update copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact form

document.getElementById("contactForm").addEventListener("submit",
    function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const subject = encodeURIComponent(
            "Portfolio Contact Message from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailtoLink =
            "mailto:ksandhyachp@gmail.com?subject=" +
            subject + "&body=" + body;

        window.location.href = mailtoLink;
    }
);
