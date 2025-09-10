const headings = document.querySelectorAll(".head");
let position = 0;
let direction = 1;

setInterval(move, 3000); // Run move() every 3 seconds

function move() {
  if (position >= 20) direction = -1;
  if (position <= 0) direction = 1;

  position += 10 * direction;

  headings.forEach((h) => {
    h.style.top = position + "px";
  });
}
function animateSkillBars() {
  const lines = document.querySelectorAll(".line");
  lines.forEach(line => {
    const rect = line.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 100;
    
    if (isVisible && !line.classList.contains("animated")) {
      const percent = line.getAttribute("data-percent");
      line.style.width = percent + "%";
      line.classList.add("animated");
    }
  });
}
window.addEventListener("scroll", animateSkillBars);
window.addEventListener("load", animateSkillBars);

