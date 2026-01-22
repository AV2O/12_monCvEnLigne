const burger = document.getElementById('burger');
const navMenu = document.querySelector('.nav-menu');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

let menu = document.querySelector('.nav-menu');
menu.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
menu.classList.add('active'); // Ouvre lent
setTimeout(()=>menu.classList.remove('active'), 1000); // Ferme lent