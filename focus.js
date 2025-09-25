document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const statusMsg = document.getElementById("statusMsg");
  statusMsg.textContent = "Thank you! I will reply soon.";

  this.reset();

  // Fun confetti effect:
  launchConfetti();
});

function launchConfetti() {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // Since we can't load external libraries, simple confetti using DOM:

    for (let i = 0; i < particleCount; i++) {
      const confetti = document.createElement("div");
      confetti.classList.add("confetti");
      confetti.style.left = randomInRange(0, window.innerWidth) + "px";
      confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3000);
    }
  }, 250);
}
