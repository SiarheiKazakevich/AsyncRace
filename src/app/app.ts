import { getCars } from '../api/garage.api';
export function initApp(): void {
  const root = document.getElementById('app');
  if (!root) throw new Error('Root element not found');

  // Создаём кнопки навигации
  const nav = document.createElement('div');
  nav.innerHTML = `
    <button id="btn-garage">Garage</button>
    <button id="btn-winners">Winners</button>
    <hr>
  `;
  root.appendChild(nav);

  const content = document.createElement('div');
  content.id = 'content';
  root.appendChild(content);

  // Слушаем кнопки
  const btnGarage = document.getElementById('btn-garage')!;
  const btnWinners = document.getElementById('btn-winners')!;

  btnGarage.addEventListener('click', () => (window.location.hash = '#garage'));
  btnWinners.addEventListener('click', () => (window.location.hash = '#winners'));

  // Отрисовка страницы
  const render = () => {
    const hash = window.location.hash;
    if (hash === '#winners') {
      renderWinners(content);
    } else {
      renderGarage(content); // по умолчанию Garage
    }
  };

  window.addEventListener('hashchange', render);

  // Первый рендер
  render();
}

// Заглушки страниц
function renderGarage(root: HTMLElement): void {
  root.innerHTML = `<h2>Garage Page</h2><p>Тут будет список машин...</p>`;
}

function renderWinners(root: HTMLElement): void {
  root.innerHTML = `<h2>Winners Page</h2><p>Тут будет список победителей...</p>`;
}

//временная функция

async function testAPI() {
  try {
    const cars = await getCars();
    console.log('Cars from server:', cars);
  } catch (err) {
    console.error(err);
  }
}

testAPI();
