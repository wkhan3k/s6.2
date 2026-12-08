const app = document.querySelector<HTMLElement>("#app")!;

let counter = 0;
let growthRate = 0; // waves per second
const upgradeCost = 10;

const heading = document.createElement("h1");
heading.textContent = "Wave Rider";

const counterDisplay = document.createElement("p");

const button = document.createElement("button");
button.textContent = "🌊";

const upgradeButton = document.createElement("button");
upgradeButton.textContent = `Buy upgrade (+1/sec) for ${upgradeCost} waves`;

function render() {
  counterDisplay.textContent = `${counter.toFixed(2)} waves`;
  upgradeButton.disabled = counter < upgradeCost;
}

button.addEventListener("click", () => {
  counter++;
  render();
});

upgradeButton.addEventListener("click", () => {
  if (counter < upgradeCost) return;
  counter -= upgradeCost;
  growthRate += 1;
  render();
});

let lastTime = performance.now();
function tick(now: number) {
  const seconds = (now - lastTime) / 1000;
  lastTime = now;
  counter += growthRate * seconds;
  render();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

app.append(heading, counterDisplay, button, upgradeButton);
render();
