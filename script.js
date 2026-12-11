const burger = document.querySelector('.burger');
const menu = document.querySelector('.burger_menu');
const submitButton = document.querySelector('#submit-button');

burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
});

document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !burger.contains(event.target)) {
        menu.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
    }
});

submitButton.addEventListener('click', (event) => {
    alert("Спасибо за отзыв!")
});