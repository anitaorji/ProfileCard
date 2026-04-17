function updateTime() {
  const timeElement = document.getElementById("time");
  timeElement.textContent = Date.now();
}

// Initial render
updateTime();

// Update every second (accessible + reasonable interval)
setInterval(updateTime, 1000);