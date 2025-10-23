const singIn = document.querySelector('.signIn');
const Popup = document.querySelector('.popup');
const iconClose = document.querySelector('.iconclose');


Popup.addEventListener('click',()=>{
    singIn.classList.add('deactive');
});

iconClose.addEventListener('click',()=>{
    singIn.classList.remove('deactive');
});