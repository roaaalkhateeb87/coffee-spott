function toggleMenu() {
    const sideMenu = document.getElementById("sideMenu");
    const overlay = document.querySelector(".overlay");
    const menuBtn = document.querySelector(".menu-btn");

    const isOpen = sideMenu.classList.toggle("open");
    overlay.classList.toggle("show", isOpen);
    sideMenu.inert = !isOpen;

    if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    }
}

document.querySelectorAll(".menu ul li a, .side-menu ul li a").forEach((link) => {
    link.addEventListener("click", function () {
        document.querySelectorAll(".menu ul li a, .side-menu ul li a").forEach((item) => {
            item.classList.remove("selected");
        });
        this.classList.add("selected");

        const sideMenu = document.getElementById("sideMenu");
        const overlay = document.querySelector(".overlay");
        const menuBtn = document.querySelector(".menu-btn");

        if (sideMenu && sideMenu.classList.contains("open")) {
            sideMenu.classList.remove("open");
            sideMenu.inert = true;
        }
        if (overlay && overlay.classList.contains("show")) {
            overlay.classList.remove("show");
        }
        if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
});