// Acceder a un elemento con id="mi-elemento"
let elemento = document.getElementById("mi-elemento");
console.log(elemento); // Muestra el elemento en la consola

elemento.style.backgroundColor = "blue";
elemento.style.color = "white";

// Acceder a elementos con class="mi-clase"
let elementos = document.getElementsByClassName("mi-clase");
console.log(elementos); // Muestra la colección de elementos en la consola

// Modificar el contenido de elementos con class="mi-clase"
for (var i = 0; i < elementos.length; i++) {
	elementos[i].innerHTML = "Hola mundo";
}