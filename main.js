// const date = document.getElementById("date");
// const today = new Date();
// const targetDate = new Date("2026-02-20");
// const seconds = Math.floor((targetDate - today) / 1000);
// const mins = Math.floor(seconds / 60);
// const hours = Math.floor(mins / 60);
// const days = Math.floor(hours / 24);
// console.log(seconds, mins, hours, days);

setInterval(() => {
  const date = document.getElementById("date");
  const today = new Date().getTime();
  const targetDate = new Date("2026-02-08T20:59:59Z").getTime();
  const diff = targetDate - today;
  // const mins = Math.floor(seconds / 60);
  // const hours = Math.floor(mins / 60);
  // const days = Math.floor(hours / 24);
  date.textContent = `
    Starts In: ${Math.floor(diff / (1000 * 60 * 60 * 24))}d ${Math.floor(
    (diff % (1000 * 60 * 60 * 24)) / 3600000
  )}h ${Math.floor((diff % (1000 * 60 * 60)) / 60000)}m ${Math.floor(
    (diff % (1000 * 60)) / 1000
  )}s
  `;
}, 1000);
