import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <h1>Cat-Griz Hometown Map</h1>
    <p>Where Montana and Montana State football players come from.</p>
  `;
}
