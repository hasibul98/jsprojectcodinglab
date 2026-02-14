let arrows = document.querySelectorAll('.arrow');
// console.log(arrow);


arrows.forEach(arrow => {
    arrow.addEventListener('click', (e) => {

        let parentLi = e.target.closest('li');
        let isOpen = parentLi.classList.contains('showMenu');

        document.querySelectorAll('.nav-links li.showMenu').forEach(li => li.classList.remove('showMenu'));

        if(!isOpen){
            parentLi.classList.add('showMenu');
        }
    })
})

let sidebar = document.querySelector('.sidebar');
// console.log(sidebar)
let sidebarBtn = document.querySelector('.bx-menu');

sidebarBtn.addEventListener('click', ()=> {
    sidebar.classList.toggle('close');
})






