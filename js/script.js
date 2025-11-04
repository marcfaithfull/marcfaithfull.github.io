const texts = document.querySelectorAll('.carousel-text');
let index = 0;

setInterval(() => {
    texts[index].classList.remove('active');
    index = (index + 1) % texts.length;
    texts[index].classList.add('active');
},
    3000);
