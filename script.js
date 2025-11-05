const btn = document.getElementById('theme-toggle');
if (btn) {
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}
