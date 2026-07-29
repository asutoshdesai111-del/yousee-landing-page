const toggleButton = document.getElementById('themeToggle');

if (toggleButton) {
  const savedTheme = localStorage.getItem('yousee-theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    toggleButton.textContent = '☀️';
  }

  toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    const isDark = document.body.classList.contains('dark-mode');
    toggleButton.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('yousee-theme', isDark ? 'dark' : 'light');
  });
}
