function repetir() {
  const btnVer = document.querySelector('.btn');
  const btnLimpiar = document.getElementById('btnClean');
  const palabraInput = document.getElementById('word');
  const numeroInput = document.getElementById('number');
  const resultado = document.querySelector('.two');
  

  btnVer.addEventListener('click', () => {

    const palabra = palabraInput.value;
    const numero = Number(numeroInput.value);

    let textoFinal = '';

    for (let i = 0; i < numero; i++) {
      textoFinal += palabra + ' ';
    }

    resultado.textContent = textoFinal;
    console.log(textoFinal);
  });

    btnLimpiar.addEventListener('click', () => {
    palabraInput.value = '';
    numeroInput.value = '';
    resultado.textContent = '';
    palabraInput.focus(); // mostrar el cursor en el primer input
  });
}
repetir();

//--------------------- Funcion cambio de color-------

const btnAplicar = document.getElementById('aplicar');
const inputColor = document.getElementById('color');
const parrafo = document.querySelector('.parrafo');

btnAplicar.addEventListener("click", () => {
  // Crear etiqueta mark
  const mark = document.createElement("mark");

  // Pasar el texto del párrafo al mark
  mark.textContent = parrafo.textContent;

  // Aplicar color elegido
  mark.style.backgroundColor = inputColor.value;

  parrafo.textContent = "";
  parrafo.appendChild(mark);
});

