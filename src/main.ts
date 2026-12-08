const app = document.querySelector<HTMLElement>("#app")!;

let counter = 0;
const growthRate = 1; // waves per second

const heading = document.createElement("h1");
heading.textContent = "Wave Rider";

const counterDisplay = document.createElement("p");

const button = document.createElement("button");
button.textContent = "🌊";

function render() {
  counterDisplay.textContent = `${counter.toFixed(2)} waves`;
}

button.addEventListener("click", () => {
  counter++;
  render();
});

// Step 4: grow smoothly based on real elapsed time
let lastTime = performance.now();
function tick(now: number) {
  const seconds = (now - lastTime) / 1000;
  lastTime = now;
  counter += growthRate * seconds;
  render();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

app.append(heading, counterDisplay, button);
render();
