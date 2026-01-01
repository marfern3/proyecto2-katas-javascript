const API_URL = "https://thronesapi.com/api/v2/Characters";

const select = document.querySelector("#character-list");
const img = document.querySelector(".character-image");

async function getCharacters() {
  try {
    const res = await fetch(API_URL);
    const characters = await res.json();

    characters.forEach((ch) => {
      const option = document.createElement("option");
      option.value = ch.imageUrl;        // guardamos la url de la imagen
      option.textContent = ch.fullName;  // texto visible en el select
      select.appendChild(option);
    });

    if (characters.length > 0) {
      img.src = characters[0].imageUrl;
      img.alt = characters[0].fullName;
    }

    select.addEventListener("change", (e) => {
      img.src = e.target.value;

      img.alt = select.options[select.selectedIndex].textContent;
    });

  } catch (error) {
    console.error("Error cargando personajes:", error);
  }
}

getCharacters();
