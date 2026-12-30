import confetti from 'canvas-confetti';

export function fireConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#4CAF50', '#FFC107', '#2196F3', '#FF5722', '#9C27B0']
  });
}

export function triggerConfetti() {
  fireConfetti();
}

export function fireFireworks() {
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti({
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2
      },
      colors: ['#4CAF50', '#FFC107', '#2196F3', '#E91E63', '#00BCD4']
    });
  }, 250);
}

export function fireCoinsBurst() {
  confetti({
    particleCount: 40,
    angle: 90,
    spread: 45,
    origin: { y: 0.7 },
    colors: ['#FFC107', '#FFD54F', '#FFB300', '#FFA000'],
    scalar: 1.2,
    shapes: ['circle']
  });
}

export function fireHeartBurst() {
  confetti({
    particleCount: 30,
    spread: 60,
    origin: { y: 0.6 },
    colors: ['#EF4444', '#F43F5E', '#FB7185'],
    scalar: 1.1
  });
}

export function fireLuckyStarsBurst() {
  const starColors = ['#FFD700', '#FFC107', '#FFA000', '#FFE600', '#FFF176', '#FF9800'];
  
  // Center high fountain of lucky stars
  confetti({
    particleCount: 45,
    spread: 80,
    origin: { y: 0.6 },
    colors: starColors,
    shapes: ['star'],
    scalar: 1.5,
    ticks: 200,
    gravity: 0.85
  });

  // Left & right celebratory angled bursts
  setTimeout(() => {
    confetti({
      particleCount: 25,
      angle: 60,
      spread: 65,
      origin: { x: 0.15, y: 0.7 },
      colors: starColors,
      shapes: ['star'],
      scalar: 1.6,
      ticks: 220,
      gravity: 0.8
    });
    confetti({
      particleCount: 25,
      angle: 120,
      spread: 65,
      origin: { x: 0.85, y: 0.7 },
      colors: starColors,
      shapes: ['star'],
      scalar: 1.6,
      ticks: 220,
      gravity: 0.8
    });
  }, 150);
}
