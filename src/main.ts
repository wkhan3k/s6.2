const app = document.querySelector<HTMLElement>("#app")!;

let counter = 0;
let growthRate = 0; // waves per second

const heading = document.createElement("h1");
heading.textContent = "Wave Rider: Santa Cruz Swell";

const counterDisplay = document.createElement("p");
const rateDisplay = document.createElement("p");

const button = document.createElement("button");
button.textContent = "🌊 Paddle out";

app.append(heading, counterDisplay, rateDisplay, button);

// Step 7: each purchase makes the next one 15% more expensive
const PRICE_GROWTH = 1.15;
function makeUpgrade(name: string, baseCost: number, rate: number) {
  let cost = baseCost;
  let owned = 0;
  const upgradeButton = document.createElement("button");
  upgradeButton.addEventListener("click", () => {
    if (counter < cost) return;
    counter -= cost;
    growthRate += rate;
    owned++;
    cost *= PRICE_GROWTH;
    render();
  });
  app.append(document.createElement("br"), upgradeButton);
  return () => {
    upgradeButton.textContent = `${name}: +${rate}/sec for ${
      cost.toFixed(1)
    } waves (owned: ${owned})`;
    upgradeButton.disabled = counter < cost;
  };
}

const upgradeRenders = [
  makeUpgrade("🏄 Surfboard", 10, 0.1),
  makeUpgrade("🏫 Surf School", 100, 2),
  makeUpgrade("🌙 Moon Pull", 1000, 50),
];

function render() {
  counterDisplay.textContent = `${counter.toFixed(2)} waves`;
  rateDisplay.textContent = `${growthRate.toFixed(1)} waves/sec`;
  upgradeRenders.forEach((renderUpgrade) => renderUpgrade());
}

button.addEventListener("click", () => {
  counter++;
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

render();
