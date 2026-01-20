export function initApp(): void {
  const root = document.getElementById('app');

  if (!root) {
    throw new Error('Root element not found');
  }

  root.innerHTML = `
    <h1>Async Race</h1>
    <p>Project initialized</p>
  `;
}
