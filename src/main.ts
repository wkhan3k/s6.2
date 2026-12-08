const app = document.querySelector<HTMLElement>("#app")!;

let counter = 0;

const heading = document.createElement("h1");
heading.textContent = "Wave Rider";

const counterDisplay = document.createElement("p");

const button = document.createElement("button");
button.textContent = "🌊";

function render() {
  counterDisplay.textContent = `${counter} waves`;
}

button.addEventListener("click", () => {
  counter++;
  render();
});

// Step 3: one free wave every second
setInterval(() => {
  counter++;
  render();
}, 1000);

app.append(heading, counterDisplay, button);
render();
