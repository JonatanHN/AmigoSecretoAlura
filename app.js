// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []; // arreglo global


function agregarAmigo() {
  let nombreAmigo = document.getElementById("amigo").value;
  // validacion de campo vacio
  if (nombreAmigo !== "" && isNaN(nombreAmigo)) {
		let listaAmigos = document.getElementById("listaAmigos");
		// arreglo
		amigos.push(nombreAmigo);
    // actualizar la lista de amigos y recorrer el array
    listaAmigos.innerHTML = "";
    amigos.forEach(function(amigo) {
      let nuevoAmigo = document.createElement("li");
      nuevoAmigo.textContent = amigo;
      listaAmigos.appendChild(nuevoAmigo);
    });
		console.log(amigos);
		document.getElementById("amigo").value = "";
	} else {
    alert("Por favor, completa este campo.");
		return;
  }
}


function sortearAmigo() {
	// validacion de al menos tres amigos
	if (amigos.length < 3) {
		alert("Agrega al menos tres amigos para sortear.");
		return;
	}
	// Limpiar resultados anteriores
	let resultados = document.getElementById("resultado");
	resultados.innerHTML = "";

	// Lógica para sortear amigos
  let amigosSorteados = [...amigos]; // Crear una copia del array original
  // obtener un ganador
  let ganador = amigosSorteados.splice(Math.floor(Math.random() * amigosSorteados.length), 1)[0];
  let nuevoResultado = document.createElement("div");
  nuevoResultado.classList.add("result");
  nuevoResultado.textContent = `el amigo secreto es: ${ganador}`;
  resultados.appendChild(nuevoResultado);
}

