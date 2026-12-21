// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("show");
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("show");
        });
    });
}

// AUTOMATIC COPYRIGHT YEAR

document.querySelectorAll(".year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
});