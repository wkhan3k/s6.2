const app = document.querySelector<HTMLElement>("#app")!;

const heading = document.createElement("h1");
heading.textContent = "Wave Rider";

const button = document.createElement("button");
button.textContent = "🌊";

app.append(heading, button);
