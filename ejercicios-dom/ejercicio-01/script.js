//1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
const btn = document.querySelector(".showme");
console.log("1.1", btn);

//1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
const h1 = document.querySelector("#pillado");
console.log("1.2", h1);

//1.3 Usa querySelector para mostrar por consola todos los p
const ps = document.querySelectorAll("p");
console.log("1.3", ps);

//1.4 Usa querySelector para mostrar por consola todos los elementos con la clase.pokemon
const pokemons = document.querySelectorAll(".pokemon");
console.log("1.4", pokemons);
//1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe".
const testMeAll = document.querySelectorAll('[data-function="testMe"]');
console.log("1.5", testMeAll);

// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe".
console.log("1.6", testMeAll[2]);