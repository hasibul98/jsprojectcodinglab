const sidebar = document.querySelector('.sidebar');
const sidebarToggler = document.querySelector('.sidebar-toggler');
const menuToggler = document.querySelector('.menu-toggler');

const collapsedSidebarHeight = '56px';
const fullSidebarHeight = 'calc(100vh - 32px)'


window.addEventListener('load', function () {

    document.addEventListener('click', function(e) {
        const clickedElm = e.target;

        const clickedOutsideSidebar =
            !sidebar.contains(clickedElm) &&
            !sidebarToggler.contains(clickedElm) &&
            !menuToggler.contains(clickedElm);

        if (clickedOutsideSidebar) {

            // ---------------------
            // DESKTOP CASE
            // ---------------------
            if (window.innerWidth >= 1024) {

                if (!sidebar.classList.contains('collapsed')) {
                    sidebar.classList.add('collapsed');
                }
            }

            // ---------------------
            // MOBILE CASE
            // ---------------------
            else {

                if (sidebar.classList.contains('menu-active')) {
                    sidebar.classList.remove('menu-active');
                    sidebar.style.height = collapsedSidebarHeight; 
                    menuToggler.querySelector('span').innerText = 'menu';
                }

            }
        }
    });

});


sidebarToggler.addEventListener('click', ()=> {
    sidebar.classList.toggle('collapsed');
})

const toggleMenu = (isMenuActice) => {
    sidebar.style.height = isMenuActice ? `${sidebar.scrollHeight}px` : collapsedSidebarHeight;

    menuToggler.querySelector('span').innerText = isMenuActice ? 'close' : 'menu';
}

menuToggler.addEventListener('click', ()=> {
    toggleMenu(sidebar.classList.toggle('menu-active'));
})


window.addEventListener('resize', ()=> {
    if(window.innerWidth >= 1024){
        sidebar.style.height = fullSidebarHeight;
        sidebar.classList.add('collapsed');
    }else{
        sidebar.classList.remove('collapsed');
        sidebar.style.height = 'auto';
        toggleMenu(sidebar.classList.contains('menu-active'));
    }
})

