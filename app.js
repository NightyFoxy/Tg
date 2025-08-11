document.addEventListener('DOMContentLoaded', () => {
  const amount = document.getElementById('amount');
  const action = document.getElementById('action');
  const result = document.getElementById('result');

  if (action) {
    action.addEventListener('click', () => {
      const val = Number(amount?.value || 0);
      result.textContent = `Результат: ${val * 2}`;
      console.log('MVP loaded, value:', val);
    });
  }
});