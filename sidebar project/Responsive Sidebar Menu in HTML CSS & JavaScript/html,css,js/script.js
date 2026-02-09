const body = document.querySelector('body'),
      sidebar = body.querySelector('.sidebar'),
      toggle = body.querySelector('.toggle'),
      searchBtn = body.querySelector('.search-box'),
      modeSwitch = body.querySelector('.toggle-switch')
      modeText = body.querySelector('.mode-text');

toggle.addEventListener('click', ()=> {
    console.log('i am toggle')
    sidebar.classList.toggle('close');
})

searchBtn.addEventListener('click', ()=> {
    console.log('i am toggle')
    sidebar.classList.remove('close');
})



modeSwitch.addEventListener('click', ()=> {
    console.log('i am switch')
    body.classList.toggle('dark');

    if(body.classList.contains('dark')){
        modeText.innerText = 'Light Mode';
    }else{
        modeText.innerText = 'Dark Mode';
    }
})

body.addEventListener('click', (e) => {
    let clickedElm = e.target;
     if (!sidebar.classList.contains('close') && !sidebar.contains(clickedElm)) {
        sidebar.classList.add('close');
    }
})

