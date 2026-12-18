import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");
const todaysDate: string = new Date().toLocaleDateString();

if (app) 
{
  app.innerHTML = `
    <h1>Cat-Griz Hometown Map</h1>
    <p>Where Montana and Montana State football players come from. Go Bobcats</p>
    <p>Today's Date = ${todaysDate}</p>
  `;
}
