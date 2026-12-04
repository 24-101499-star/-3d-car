// Opens and closes the mobile / tablet menu.
(function () {
    var header = document.querySelector('header');
    var burger = header && header.querySelector('.burger-menu');
    if (!burger) return;

    burger.setAttribute('role', 'button');
    burger.setAttribute('tabindex', '0');
    burger.setAttribute('aria-label', 'Menu');

    function setOpen(open) {
        header.classList.toggle('nav-open', open);
        burger.setAttribute('aria-expanded', String(open));
    }
    function toggle() {
        setOpen(!header.classList.contains('nav-open'));
    }

    setOpen(false);
    burger.addEventListener('click', toggle);
    burger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });
    document.addEventListener('click', function (e) {
        if (!header.contains(e.target) || e.target.closest('ul a')) setOpen(false);
    });
})();
