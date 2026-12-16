
function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("open");
    document.querySelector(".overlay").classList.toggle("show");
}
document.querySelectorAll('.menu ul li a, .side-menu ul li a').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('.menu ul li a, .side-menu ul li a').forEach(item => {
            item.classList.remove('selected');
        });
        this.classList.add('selected');

        const sideMenu = document.getElementById('sideMenu');
        const overlay = document.querySelector('.overlay');
        if (sideMenu && sideMenu.classList.contains('open')) {
            sideMenu.classList.remove('open');
        }
        if (overlay && overlay.classList.contains('show')) {
            overlay.classList.remove('show');
        }
    });
});