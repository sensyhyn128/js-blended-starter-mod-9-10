const countdown = document.querySelector('.js-countdown');

export function startDispatchCountdown(duration) {
  //дата в майбутньому = теперішній час + тривалість доставки
  const endTime = Date.now() + duration;
  return new Promise((resolve) => {
    const intervalId = setInterval(() => {
      const timeLeft = endTime - Date.now();
      const seconds = Math.ceil(timeLeft / 1000);

      if (seconds <= 0) {
        clearInterval(intervalId);
        countdown.textContent = 'Доставку завершено'
        resolve();
        return;
      }
      countdown.textContent = `До завершення доставки: ${seconds} с`
    }, 1000);
  })
  // Обчислюйте timeLeft і seconds та показуйте залишок часу.
  // Після завершення зупиніть інтервал і викличте resolve().
}


// Для перевірки функції тимчасово приберіть коментар:
// startDispatchCountdown(10000);
