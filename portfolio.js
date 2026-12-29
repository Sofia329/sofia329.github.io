document.getElementById("year").textContent = new Date().getFullYear();

const message =
  "Special thanks to Prof David Malan, Brian Yu, Carter Zenke and CS50 Teaching team";
const output = document.getElementById("typewriter");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Start each single-play GIF when its project comes into view.
if ('IntersectionObserver' in window && !reduceMotion) {
  const demos = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.35) continue;
      const image = entry.target;
      image.src = image.getAttribute('src').split('?')[0] + '?play=' + Date.now();
    }
  }, { threshold: 0.35 });
  document.querySelectorAll('.project img').forEach(image => demos.observe(image));
}

if (reduceMotion) {
  output.textContent = message;
} else {
  let index = 0;

  function typeNextCharacter() {
    if (index < message.length) {
      output.textContent += message[index];
      index += 1;
      setTimeout(typeNextCharacter, 35);
    }
  }

  typeNextCharacter();
}
