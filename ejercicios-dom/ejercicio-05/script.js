const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

//Contenedor principal
const app = document.createElement("div");
app.style.maxWidth = "600px";
app.style.margin = "40px auto";
app.style.fontFamily = "Arial, sans-serif";

//Título
const title = document.createElement("h1");
title.textContent = "Metal Albums";
title.style.textAlign = "center";

//Lista
const ul = document.createElement("ul");
ul.style.listStyle = "none";
ul.style.padding = "0";

albums.forEach((album) => {
    const li = document.createElement("li");
    li.textContent = album;

    li.style.padding = "12px";
    li.style.marginBottom = "8px";
    li.style.background = "#f2f2f2";
    li.style.borderRadius = "6px";
    li.style.textAlign = "center";

    ul.appendChild(li);
});

//Montaje
app.appendChild(title);
app.appendChild(ul);
document.body.appendChild(app);