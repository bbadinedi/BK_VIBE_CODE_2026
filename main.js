// Theme Management
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

const getPreferredTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    return savedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const setTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  
  if (theme === 'dark') {
    sunIcon.style.display = 'block';
    moonIcon.style.display = 'none';
  } else {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
  }
};

// Initialize theme
setTheme(getPreferredTheme());

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// Toto Random Number Generator
const generateBtn = document.getElementById('generate-toto-numbers');
const display = document.getElementById('toto-numbers-display');

const generateNumbers = () => {
  const numbers = new Set();
  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 49) + 1);
  }
  return Array.from(numbers).sort((a, b) => a - b);
};

generateBtn.addEventListener('click', () => {
  const luckyNumbers = generateNumbers();
  display.innerHTML = '';
  
  luckyNumbers.forEach((num, index) => {
    setTimeout(() => {
      const ball = document.createElement('div');
      ball.className = 'number-ball';
      ball.textContent = num;
      display.appendChild(ball);
    }, index * 100);
  });
});

// Main Action Button
document.getElementById('main-action').addEventListener('click', () => {
  alert('Welcome to the Vibe! Explore the Toto Generator below.');
});