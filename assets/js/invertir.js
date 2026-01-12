
const inputWords = document.querySelector("#words");
const btnInvertir = document.querySelector("#invertir");
const mostrarPalabra = document.querySelector("#showResult"); 


function invertirPalabra(str) {
  return str.split("").reverse().join("");
}

btnInvertir.addEventListener("click", () => {
  const texto = inputWords.value; 
  if (texto.trim() === "") {      
    resultado.textContent = "Por favor ingresa una palabra u oración.";
    return;
  }

  const invertido = invertirPalabra(texto);

 mostrarPalabra.textContent = invertido;
  console.log(invertirPalabra);
});
