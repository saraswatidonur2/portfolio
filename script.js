// Mobile menu: open and close
const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
// Close the menu after choosing a link
links.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', false);
});
// Keep the footer year current
document.getElementById('year').textContent = new Date().getFullYear();
