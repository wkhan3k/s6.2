const app = document.querySelector<HTMLElement>("#app")!;

let counter = 0;
let growthRate = 0; // waves per second

// Step 7: each purchase makes the next one 15% more expensive
const PRICE_GROWTH = 1.15;

// Step 9: upgrades are described by data instead of hard-coded calls
// Step 10: more items, each with a description
interface Item {
  name: string;
  cost: number;
  rate: number;
  description: string;
}

const availableItems: Item[] = [
  {
    name: "🏄 Surfboard",
    cost: 10,
    rate: 0.1,
    description: "A dinged-up foam board. Slow, but it gets you out there.",
  },
  {
    name: "🦦 Otter Scout",
    cost: 50,
    rate: 0.5,
    description: "A friendly otter who points out sets before they break.",
  },
  {
    name: "🏫 Surf School",
    cost: 100,
    rate: 2,
    description: "Teach tourists to surf and they bring the waves to you.",
  },
  {
    name: "🌀 Storm Swell",
    cost: 500,
    rate: 10,
    description: "A storm far out at sea sends bigger waves to Steamer Lane.",
  },
  {
    name: "🌙 Moon Pull",
    cost: 1000,
    rate: 50,
    description: "Convince the moon to pull a little harder on the tides.",
  },
];

const heading = document.createElement("h1");
heading.textContent = "Wave Rider: Santa Cruz Swell";

const counterDisplay = document.createElement("p");
const rateDisplay = document.createElement("p");

const button = document.createElement("button");
button.textContent = "🌊 Paddle out";

app.append(heading, counterDisplay, rateDisplay, button);
app.append(document.createElement("hr"));

const upgrades = availableItems.map((item) => {
  const upgrade = {
    item,
    cost: item.cost,
    owned: 0,
    button: document.createElement("button"),
  };
  upgrade.button.addEventListener("click", () => {
    if (counter < upgrade.cost) return;
    counter -= upgrade.cost;
    growthRate += item.rate;
    upgrade.owned++;
    upgrade.cost *= PRICE_GROWTH;
    render();
  });
  const description = document.createElement("p");
  description.textContent = item.description;
  app.append(upgrade.button, description);
  return upgrade;
});

function render() {
  counterDisplay.textContent = `${counter.toFixed(2)} waves`;
  rateDisplay.textContent = `${growthRate.toFixed(1)} waves/sec`;
  for (const upgrade of upgrades) {
    upgrade.button.textContent =
      `${upgrade.item.name}: +${upgrade.item.rate}/sec for ${
        upgrade.cost.toFixed(1)
      } waves (owned: ${upgrade.owned})`;
    upgrade.button.title = upgrade.item.description;
    upgrade.button.disabled = counter < upgrade.cost;
  }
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
