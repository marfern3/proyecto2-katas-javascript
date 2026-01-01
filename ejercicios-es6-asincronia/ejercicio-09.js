const img = document.querySelector(".random-image");

function getRandomId(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function loadRandomPokemon() {
  try {
    const id = getRandomId(1, 151);
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();

    // Imagen "bonita" (oficial). Si no existe, cae a otra.
    const sprite =
      data.sprites.other["official-artwork"].front_default ||
      data.sprites.other.dream_world.front_default ||
      data.sprites.front_default;

    img.src = sprite;
    img.alt = data.name;

    console.log(`Pokemon: ${data.name} (ID ${id})`);
  } catch (error) {
    console.error("Error cargando Pokemon:", error);
  }
}

loadRandomPokemon();
