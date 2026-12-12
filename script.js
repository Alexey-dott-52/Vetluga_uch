const burger = document.querySelector('.burger');
const menu = document.querySelector('.burger_menu');

if (burger && menu) {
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
}

const submitButton = document.querySelector('#submit-button');
if (submitButton) {
    submitButton.addEventListener('click', () => {
        alert('Спасибо за отзыв!');
    });
}

const controls = document.querySelector('.audio_controls');

if (controls) {
    const buttons = controls.querySelectorAll('button');
    const backBtn = buttons[0];        // − 5 сек
    const playPauseBtn = buttons[1];   // Пауза / Играть
    const forwardBtn = buttons[2];     // + 5 сек
    const audio = document.querySelector('audio');

    if (audio) {
        backBtn.addEventListener('click', () => {
            audio.currentTime = Math.max(0, audio.currentTime - 5);
        });

        forwardBtn.addEventListener('click', () => {
            audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
        });

        playPauseBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                playPauseBtn.textContent = 'Пауза';
            } else {
                audio.pause();
                playPauseBtn.textContent = 'Играть';
            }
        });
    } else {
        console.log('Аудио не найдено на странице');
    }
}
